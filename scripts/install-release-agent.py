#!/usr/bin/env python3
"""Install the reviewed Android publisher in this macOS login session."""
import argparse
import os
from pathlib import Path
import plistlib
import re
import shlex
import subprocess
import sys
import tempfile

HOME = Path.home()
ROOT = HOME / 'Library/Application Support/KinTaoRai'
LABEL = 'app.kintaorai.android-release'
PLIST = HOME / 'Library/LaunchAgents' / (LABEL + '.plist')
CLIENT = HOME / '.local/bin/kintaorai-release'
DOMAIN = 'gui/' + str(os.getuid())


def install(path, data, mode):
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as fp:
        fp.write(data)
        os.fchmod(fp.fileno(), mode)
    os.replace(fp.name, path)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', required=True, help='owner/repo of the Android app')
    parser.add_argument('--qa-cert', required=True, help='pinned QA certificate SHA-256, not the signing key')
    parser.add_argument('--from-build', required=True, type=int)
    args = parser.parse_args()
    if sys.platform != 'darwin' or os.getuid() == 0 or os.getenv('CI'):
        parser.error('Run in the signing Mac login session')
    if not (re.fullmatch(r'[\w.-]+/[\w.-]+', args.source) and
            re.fullmatch('[0-9a-f]{64}', args.qa_cert) and args.from_build > 0):
        parser.error('Invalid app repository, certificate or build number')
    os.umask(0o077)
    for tool in [CLIENT.with_name('gh'), ROOT / 'runtime/java/bin/java',
                 *(ROOT / 'runtime/android' / i for i in ['apksigner', 'zipalign', 'aapt'])]:
        if not os.access(tool, os.X_OK):
            parser.error('Missing executable: ' + str(tool))
    if not (ROOT / 'signing/kintaorai-production.p12').is_file():
        parser.error('Configure the production signing identity first')

    wrapper = f"""#!/bin/sh
set -eu
umask 077
root="$HOME/Library/Application Support/KinTaoRai"
export JAVA_HOME="$root/runtime/java"
export PATH="$HOME/.local/bin:$JAVA_HOME/bin:$root/runtime/android:/usr/bin:/bin:/usr/sbin:/sbin"
export KTR_SOURCE={shlex.quote(args.source)}
export KTR_QA_CERT={args.qa_cert}
export GH_PROMPT_DISABLED=1 GH_NO_UPDATE_NOTIFIER=1
exec /usr/bin/python3 -I -B -u "$root/tools/promote.py" "$@"
"""
    logs = ROOT / 'logs'
    logs.mkdir(mode=0o700, exist_ok=True)
    agent = dict(Label=LABEL, ProgramArguments=[str(CLIENT), '--auto-from', str(args.from_build), '--publish'],
                 WorkingDirectory=str(ROOT), RunAtLoad=True, StartInterval=120, ProcessType='Background',
                 StandardOutPath=str(logs / 'releases.log'), StandardErrorPath=str(logs / 'releases.err'))
    # Never check out a branch or run downloaded code with access to the signing identity.
    if subprocess.run(['launchctl', 'print', DOMAIN + '/' + LABEL], stdout=subprocess.DEVNULL,
                      stderr=subprocess.DEVNULL).returncode == 0:
        subprocess.run(['launchctl', 'bootout', DOMAIN + '/' + LABEL], check=True)
    install(ROOT / 'tools/promote.py', Path(__file__).with_name('promote.py').read_bytes(), 0o600)
    install(CLIENT, wrapper.encode(), 0o700)
    install(PLIST, plistlib.dumps(agent), 0o600)
    subprocess.run(['plutil', '-lint', PLIST], check=True)
    subprocess.run(['launchctl', 'bootstrap', DOMAIN, PLIST], check=True)
    print('Installed', LABEL, 'from build', args.from_build)


if __name__ == '__main__':
    main()
