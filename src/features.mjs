// Order, anchors and examples are shared across languages. The whole guide is static HTML.
export function topics(t) {
  return [
    {
      id: 'meals', glyph: 'lunch', name: t('บันทึกมื้ออาหาร', 'Meal diary'),
      title: t('จดมื้อที่กิน วางแผนมื้อถัดไป', 'Log a meal or plan one ahead'),
      screens: [
        ['diary', t('อาหารที่จดวันนี้', 'Today’s diary'), 780, 1828],
        ['review', t('ตรวจรายการก่อนบันทึก', 'Review a meal'), 780, 1828],
        ['photos', t('รูปในมื้ออาหาร', 'Meal photos'), 780, 1688],
        ['details', t('รายละเอียดมื้อเช้า', 'Breakfast details'), 780, 1828],
        ['plan', t('มื้อที่วางแผนไว้', 'A planned meal'), 780, 1828],
      ],
      tags: 'breakfast lunch dinner snack repeat photo camera มื้อเช้า มื้อกลางวัน มื้อเย็น ของว่าง ถ่ายรูป',
      entries: [
        [
          t('เริ่มจากมื้อที่กำลังกิน', 'Start with what you ate'),
          t('แตะปุ่ม + แล้วเลือกมื้อเช้า มื้อกลางวัน มื้อเย็น หรือของว่าง เลือกวันที่และเวลาได้เอง เพิ่มอาหารทีละหลายอย่าง แล้วดูแคลอรี สารอาหาร และราคารวมก่อนบันทึก', 'Tap + and choose breakfast, lunch, dinner or a snack. Pick the date and time, add several foods together, then check the calories, macros and total price before saving.'),
        ],
        [
          t('กินเหมือนเดิมก็จดได้เร็วขึ้น', 'Repeat a favorite'),
          t('เลือกอาหารหรือมื้อที่เคยจดไว้ แอปจะเริ่มจากปริมาณล่าสุดและใช้ราคาเดิมได้เมื่อหน่วยตรงกัน วันนี้กินน้อยลงหรือสั่งไข่เพิ่ม ก็แก้ก่อนบันทึกได้', 'Start with a recent meal or food. Reuse the last amount and a compatible price, then adjust what changed. Had half the rice today? Change just that item.'),
        ],
        [
          t('ถ่ายรูปไว้ช่วยจำ', 'Start with a photo'),
          t('ถ่ายรูปหรือเลือกจากคลังได้มากกว่าหนึ่งรูป เปิดรูปดูระหว่างเลือกเมนูและระบุปริมาณเอง ปัดเพื่อดูรูปอื่น กดค้างเพื่อขยายเต็มจอ หรือลบเฉพาะรูปโดยเก็บมื้อไว้', 'Take a picture or attach several from your gallery. Use them as a reference while you choose the foods and amounts yourself. Swipe between photos, press and hold for a full-screen view, or remove a photo and keep the meal.'),
        ],
        [
          t('แก้มื้อที่บันทึกไปแล้ว', 'Fix a saved meal'),
          t('เปิดมื้อจากหน้าแรกหรือสรุปของวันนั้น เลือกเวลาถ้ามีหลายรายการในมื้อเดียวกัน จากนั้นเพิ่มหรือลบอาหาร แก้ปริมาณ ราคา เวลา หรือย้ายมื้อได้', 'Open a meal from Home or the daily recap. If you logged lunch twice, pick the time you want. Add or remove foods, change the price, portion, time or meal, or delete the entry.'),
        ],
        [
          t('เตรียมเมนูล่วงหน้าหลายวัน', 'Plan several days at once'),
          t('เลือกวันที่จะกินเมนูเดียวกันได้หลายวัน พอถึงวันจริงค่อยตรวจปริมาณและยืนยัน มื้อที่วางแผนไว้จะยังไม่รวมในยอดที่กินจริง', 'Choose several dates for the same meal. When the day comes, check what you actually ate and confirm it. Planned meals stay out of your logged totals until then.'),
        ],
      ],
      link: ['#kw-lunch', t('ลองจดมื้อกลางวัน', 'Try logging lunch')],
    },
    {
      id: 'search', glyph: 'search', name: t('ค้นหาและเพิ่มอาหาร', 'Search & My Foods'),
      title: t('หาเมนูที่คุ้นเคยได้ทั้งสองภาษา', 'Find a dish in Thai or English'),
      screens: [
        ['lookup', t('ค้นหากะเพรา', 'Search for pad kra pao'), 780, 1688],
        ['browse', t('เลือกตามหมวด', 'Browse categories'), 780, 1828],
        ['recent', t('อาหารและมื้อล่าสุด', 'Recent foods and meals'), 780, 1688],
        ['identify', t('เลือกอาหารจากรูป', 'Match food to a photo'), 780, 1828],
      ],
      tags: 'catalog catalogue offline category database Thai search กะเพรา ฐานข้อมูล ออฟไลน์ หมวดหมู่',
      entries: [
        [
          t('เลือกเมนูให้ตรงกับที่กิน', 'Look up the right version'),
          t('พิมพ์ “กะเพรา” หรือ “pad kra pao” แล้วเลือกไก่ หมูสับ หมูกรอบ เนื้อ หรือกุ้ง ค้นหาได้ทั้งสองภาษาโดยไม่ต้องเปลี่ยนภาษาแอป แตะดูทั้งหมดเพื่อเปิดรายการที่ยาวขึ้น', 'Try “กะเพรา” or “pad kra pao” and choose chicken, minced pork, crispy pork, beef or shrimp. Search in either language without changing the menus. Tap View all for more matches.'),
        ],
        [
          t('ค้นหาได้แม้ไม่มีเน็ต', 'Browse the offline catalog'),
          t('ในเครื่องมีอาหาร 7,410 รายการ แบ่งเป็น 15 หมวด รวมอาหารไทย 2,047 เมนู รูปพิกเซลช่วยแยกเมนูที่คล้ายกัน คุณค่าทางโภชนาการของอาหารปรุงสำเร็จเป็นค่าประมาณจากสูตร', 'Browse 7,410 foods in 15 categories, including 2,047 Thai recipes. Pixel illustrations help distinguish similar dishes. Recipe nutrition is an estimate and can vary with ingredients and preparation.'),
        ],
        [
          t('ตามหามื้อเก่า', 'Search your own diary'),
          t('ค้นหาจากชื่ออาหารหรือวันที่ ลองพิมพ์ “เมื่อวาน” เพื่อย้อนดูมื้อที่จดไว้ หรือเลือกจากอาหารและมื้อล่าสุดได้ทันที', 'Look for a food or a date. Type “yesterday” to find earlier meals, or pick directly from recent foods and meals.'),
        ],
        [
          t('เพิ่มอาหารของฉัน', 'Keep your own foods'),
          t('ถ้าหาไม่เจอ ให้ตั้งชื่ออาหาร เลือกหน่วยอ้างอิง แล้วใส่ข้อมูลโภชนาการ เก็บไว้ใช้ครั้งต่อไปได้ รวมถึงสินค้าที่ตรวจข้อมูลจากฉลากแล้ว', 'If a food is missing, give it a name, choose what the nutrition values refer to and enter the numbers. Save it in My Foods alongside products you’ve checked against a label.'),
        ],
      ],
      link: ['#kw-lookup', t('ลองค้นหากะเพรา', 'Search for pad kra pao')],
    },
    {
      id: 'scan', glyph: 'scan', name: t('บาร์โค้ดและฉลาก', 'Barcodes & labels'),
      title: t('สแกนสินค้า แล้วอ่านฉลากต่อได้เลย', 'Scan the barcode, then the label if needed'),
      screens: [
        ['read', t('อ่านฉลากครบแล้ว', 'Label scan complete'), 780, 1828],
        ['found', t('พบสินค้าแล้ว', 'Barcode match'), 780, 1828],
        ['check', t('ตรวจข้อมูลโภชนาการ', 'Check nutrition facts'), 780, 1828],
        ['compare', t('ตรวจค่าที่อ่านได้ต่างกัน', 'Two possible readings'), 780, 1828],
      ],
      tags: 'scan scanner barcode EAN UPC OCR camera nutrition facts package product chart สแกน กล้อง ตารางโภชนาการ อ่านฉลาก',
      entries: [
        [
          t('สแกนหรือพิมพ์เลขบาร์โค้ด', 'Start with a product code'),
          t('สแกนบาร์โค้ด EAN หรือ UPC จากช่องค้นหาหรือหน้าเพิ่มอาหาร หรือพิมพ์รหัสเองก็ได้ แอปค้นจากสินค้าที่เคยบันทึกและฐาน Open Food Facts สำหรับไทยที่มีสินค้า 8,984 รายการในเครื่อง ถ้าข้อมูลครบ ก็เลือกปริมาณและใส่ราคาได้ทันที', 'Scan an EAN or UPC barcode from Search or Add food, or type the code. The app checks saved products and 8,984 packaged products from Open Food Facts for Thailand, right on your phone. If the details are complete, go straight to quantity and price.'),
        ],
        [
          t('พลิกไปด้านข้อมูลโภชนาการ', 'Turn the package around'),
          t('ถ้าข้อมูลไม่ครบ แอปจะเก็บค่าที่มีไว้แล้วอ่านส่วนที่ขาดจากฉลากภาษาไทยหรืออังกฤษ ถ้าไม่มีบาร์โค้ดหรือสแกนไม่ติด ให้ข้ามไปที่ฉลากหรือเลือกรูปจากคลังได้เลย', 'If details are missing, turn the package to show the nutrition panel. The app keeps the information it has and reads Thai or English text on your phone. You can also skip the barcode or use a label photo from your gallery.'),
        ],
        [
          t('อ่านได้แค่ไหนก็หยุดตรวจได้', 'Check the numbers as they appear'),
          t('เมื่อได้ค่าแรก คุณหยุดเพื่อกรอกส่วนที่เหลือเองได้ พออ่านครบทั้งปริมาณอ้างอิง แคลอรี โปรตีน คาร์บ และไขมัน ภาพจะหยุดให้ตรวจ ยกกล่องออกได้โดยค่าไม่หาย', 'Stop after the first reading to fill in the rest yourself. Once the scanner has the serving reference, calories, protein, carbs and fat, it freezes the image. You can put the package down without losing the numbers.'),
        ],
        [
          t('ตรวจหน่วยและคอลัมน์', 'Check which column you’re reading'),
          t('ขยับกล่องเพื่ออ่านฉลากโค้งหรือส่วนที่มองไม่ชัด เทียบตัวเลขกับรูปต้นฉบับ เลือกค่าต่อหน่วยบริโภคหรือต่อ 100 กรัมหรือ 100 มล. ให้ตรงกับฉลาก แล้วแก้ค่าที่อ่านผิดได้', 'Move around a curved label for another view. Compare competing readings with the photo and choose the right column, such as per serving, per 100 g or per 100 ml. Correct any value before confirming.'),
        ],
        [
          t('ใช้ครั้งเดียวหรือผูกกับบาร์โค้ด', 'Use once or remember it'),
          t('ถ้าเจอหลายรายการ ให้ตรวจชื่อและขนาดบรรจุก่อนเลือก หากไม่พบสินค้า คุณตั้งชื่อและบันทึกเองหรือเชื่อมกับอาหารที่มีอยู่ได้ เมื่อสูตรเปลี่ยน เลือกได้ว่าจะใช้ค่าใหม่กับมื้อไหนบ้าง', 'If several products match, check the name and pack size. For an unknown code, name a new product or link an existing food. Use it once or save it to My Foods. When a recipe changes, you can keep earlier meals as logged or review which matching entries to update.'),
        ],
        [
          t('สแกนต่อในมื้อเดียวกัน', 'Scan the next item'),
          t('เพิ่มสินค้าชิ้นถัดไปในมื้อเดิมได้ทันที ถ้าต้องพัก กลับมาทำรายการสแกนที่ยังไม่เสร็จต่อได้ภายใน 24 ชั่วโมง', 'Keep adding products to the same meal. If you’re interrupted, return to an unfinished scan within 24 hours.'),
        ],
      ],
      link: ['#kw-camera', t('ลองสแกนกล่องตัวอย่าง', 'Try the scanner demo')],
    },
    {
      id: 'portions', glyph: 'ruler', name: t('ปริมาณและราคา', 'Portions & prices'),
      title: t('ซื้อทั้งแพ็ก จดเฉพาะที่กิน', 'Bought the whole pack? Log just your share'),
      screens: [
        ['pack', t('คิดราคาตามที่กิน', 'Part of a pack'), 780, 1828],
        ['dish', t('ปริมาณต่อจาน', 'One plate of noodles'), 780, 1828],
        ['glass', t('ตั้งปริมาตรแก้ว', 'Set the glass size'), 780, 1828],
        ['egg', t('แก้จำนวนฟอง', 'Change the egg count'), 780, 1828],
        ['coffee', t('กาแฟไม่เต็มแก้ว', 'Part of a glass'), 780, 1828],
      ],
      tags: 'portion grams ml unit servings packs discount free price น้ำหนัก กรัม หน่วย จาน ขวด โปรโมชั่น',
      entries: [
        [
          t('เลื่อนหรือพิมพ์ปริมาณ', 'Slide or type an exact amount'),
          t('เลือกกรัมหรือมิลลิลิตร หรือใช้หน่วยที่เหมาะกับอาหาร เช่น จาน ชาม ฟอง แก้ว ขวด หรือแพ็ก เลื่อนไม้บรรทัดตามหน่วยที่เลือก หรือพิมพ์ 0.5 ถ้ากินครึ่งเดียว ยอดจะเปลี่ยนตามทันที', 'Use grams or milliliters, or pick a unit that fits the food, like a plate, bowl, egg, glass, bottle or pack. Slide the ruler in that unit or type 0.5 for half. Calories, macros and cost update together.'),
        ],
        [
          t('กำหนดขนาดที่ใช้จริง', 'Use your own bowl or glass'),
          t('ตั้งน้ำหนักต่อจานหรือปริมาตรต่อแก้วให้แอปจำไว้ได้ สำหรับสินค้าบรรจุห่อ เปิดรายละเอียดสินค้าเพื่อดูขนาดทั้งห่อเทียบกับหนึ่งหน่วยบริโภค', 'Save how many grams fit on your plate or how many milliliters your glass holds. For packaged foods, open product details to check the full pack size against a single serving.'),
        ],
        [
          t('แยกของฟรีออกจากราคาที่ยังไม่รู้', 'Leave unknown prices blank'),
          t('ใส่ราคาต่อชิ้นหรือราคาของปริมาณที่กิน สกุลเงินมาจากการตั้งค่า เว้นว่างไว้ถ้ายังไม่รู้ราคา ใส่ 0 เมื่อได้มาฟรี มื้อที่ยังใส่ราคาไม่ครบจะบอกให้รู้', 'Enter the price per item or for the amount eaten. The currency comes from Settings. Leave the price blank if you don’t know it. Enter 0 for something free. You can see when a meal total is missing prices.'),
        ],
        [
          t('เฉลี่ยราคาเมื่อซื้อยกแพ็กหรือมีของแถม', 'Split a multipack or promotion'),
          t('ใส่ยอดที่จ่าย จำนวนที่ได้รับรวมของแถม และขนาดต่อชิ้น แอปจะเฉลี่ยราคาให้ ครั้งต่อไปเลือกใช้ราคาล่าสุดที่ตรงกับขนาดสินค้า หรือใส่ราคาใหม่ได้ แอปเก็บเศษสตางค์ไว้คำนวณแม้จะแสดงราคาที่ปัดแล้ว', 'Enter what you paid, how many items you received including any extras, and the size of each. Next time you can reuse a recent price for a matching pack size or enter a new one. Calculations keep fractions even when the display rounds the price.'),
        ],
      ],
      link: ['#kw-measure', t('ลองปรับปริมาณ', 'Try changing a portion')],
    },
    {
      id: 'today', glyph: 'home', name: t('ภาพรวมวันนี้', 'Daily balance'),
      title: t('วันนี้กินไปเท่าไหร่ เหลืองบอีกเท่าไหร่', 'See what’s left for today'),
      screens: [
        ['home', t('ยอดคงเหลือวันนี้', 'Today’s balance'), 780, 1828],
        ['breakdown', t('แคลอรีแยกตามสารอาหาร', 'Calories by macro'), 780, 1828],
        ['date', t('เลือกวันที่', 'Pick a date'), 780, 1828],
      ],
      tags: 'home balance calories macros protein carbs fat progress calendar หน้าแรก ปฏิทิน สารอาหาร ค่าใช้จ่าย',
      entries: [
        [
          t('ดูยอดได้แม้ไม่ได้ตั้งเป้า', 'Read your balance at a glance'),
          t('หน้าแรกแสดงแคลอรีและงบที่เหลือ หรือบอกว่าเกินไปเท่าไหร่ ถ้าไม่ได้ตั้งเป้าก็ยังดูยอดสะสมได้ เลื่อนลงไปดูมื้อก่อนหน้าได้โดยมียอดย่ออยู่ด้านบน', 'Home shows your remaining calories and budget, or how far you’ve gone over. With no target, you still see your totals. Scroll through your meals and a compact summary stays in view.'),
        ],
        [
          t('ไล่ดูว่าแคลอรีมาจากไหน', 'See where the calories came from'),
          t('แตะยอดแคลอรีเพื่อดูแยกตามมื้อหรือตามโปรตีน คาร์บ และไขมัน ดูจำนวนกรัมเทียบกับเป้า และดูราคาต่อกรัมเมื่อมีข้อมูลเพียงพอ', 'Tap the calorie total to see a breakdown by meal or by protein, carbs and fat. Compare grams with your goals and see cost per gram when the relevant nutrition and price data are available.'),
        ],
        [
          t('กลับไปดูวันอื่น', 'Move between dates'),
          t('แตะวันที่เพื่อเปิดปฏิทิน ย้อนดูมื้อเก่า วางแผนวันถัดไป หรือกลับมาวันนี้ หน้าแรกจะแนะนำมื้อถัดไปตามเวลาและมื้อที่จดไว้แล้ว คุณเลือกมื้ออื่นได้เสมอ', 'Tap the date to revisit a day, plan ahead or return to today. Home suggests a next meal based on the time and what you’ve logged. Choose another meal whenever you like.'),
        ],
      ],
    },
    {
      id: 'budget', glyph: 'wallet', name: t('งบและสกุลเงิน', 'Budget & currency'),
      title: t('ตั้งงบให้เข้ากับแต่ละวัน', 'Make your budget fit your week'),
      screens: [
        ['history', t('ค่าอาหารย้อนหลัง', 'Spending history'), 780, 1828],
        ['daily', t('งบวันนี้', 'Daily budget'), 780, 1828],
        ['transfer', t('ย้ายงบข้ามวัน', 'Move money between days'), 780, 1828],
        ['carry', t('ยกยอดอัตโนมัติ', 'Automatic carryover'), 780, 1828],
        ['currency', t('เลือกสกุลเงิน', 'Choose a currency'), 780, 1834],
      ],
      tags: 'money cost budget carryover transfer exchange rate THB USD history บาท เงิน ย้ายงบ ยกยอด อัตราแลกเปลี่ยน',
      entries: [
        [
          t('วันทำงานกับวันหยุดใช้งบต่างกันได้', 'Give weekends a different budget'),
          t('ตั้งงบเท่ากันทุกวัน แยกวันธรรมดากับวันหยุด หรือกำหนดทีละวันตั้งแต่จันทร์ถึงอาทิตย์ ถ้าอยากดูแค่รายจ่าย ให้เลือกไม่จำกัดงบ การตั้งงบเป็น 0 หมายถึงตั้งใจไม่ใช้เงินในวันนั้น', 'Use one daily amount, split weekdays and weekends, or set a different amount for each day of the week. Choose no limit to track spending alone. A zero budget means you plan to spend nothing that day.'),
        ],
        [
          t('ปรับเฉพาะวันหรือย้ายงบ', 'Move money between days'),
          t('แตะงบที่หน้าแรกเพื่อเพิ่มหรือลดวงเงินเฉพาะวัน ย้ายงบระหว่างวันที่ใช้สกุลเงินเดียวกันแล้วตรวจยอดทั้งสองวันก่อนยืนยัน หรือเปิดให้ยกยอดที่เหลือไปพรุ่งนี้อัตโนมัติ', 'Tap the budget on Home to change one date without changing your weekly routine. Preview a transfer between eligible dates in the same currency, or turn on automatic carryover to move unused budget to tomorrow.'),
        ],
        [
          t('ดูแนวโน้มค่าอาหาร', 'Trace a change in spending'),
          t('เปิดประวัติค่าใช้จ่าย เลือกช่วงวันที่ แล้วดูกราฟรายสัปดาห์หรือรายเดือน ค่าเฉลี่ย และวันที่ใช้เงินมากที่สุด เปิดดูแต่ละมื้อเพื่อเช็กรายการที่ยังขาดราคา', 'Choose a time period in spending history. Check weekly or monthly trends, averages and your highest-spending day. Open individual meals to see which prices are still missing.'),
        ],
        [
          t('เปลี่ยนสกุลเงินเมื่อเดินทาง', 'Change currency when you travel'),
          t('เลือกได้จาก 155 สกุลเงินในการตั้งค่า เมื่อต้องใช้อัตราแลกเปลี่ยนล่าสุด ให้เชื่อมต่ออินเทอร์เน็ต เก็บยอดเดิมไว้ในสกุลเงินเดิมหรือดูตัวอย่างยอดแปลงก่อนยืนยัน ใช้อัตราล่าสุดที่บันทึกไว้หรือกรอกเองได้เมื่อออฟไลน์ ยอดและสกุลเงินต้นฉบับยังอยู่ในประวัติและไฟล์ส่งออก', 'Choose from 155 currencies for new entries in Settings. Keep earlier amounts in their original currencies or preview a conversion and your new budget. Use a cached rate or type one offline. Fetching a fresh rate needs internet access. Records and exports keep the original values.'),
        ],
      ],
    },
    {
      id: 'goals', glyph: 'heart', name: t('โปรไฟล์และเป้าหมาย', 'Profile & goals'),
      title: t('ตั้งเฉพาะเป้าที่อยากติดตาม', 'Choose what you want to track'),
      screens: [
        ['target', t('เป้าหมายเริ่มต้น', 'Starting goal'), 780, 1834],
        ['activity', t('กิจกรรมประจำสัปดาห์', 'Weekly activity'), 780, 1834],
        ['macros', t('ตั้งสัดส่วนสารอาหาร', 'Macro percentages'), 780, 1828],
        ['profile', t('เป้าหมายในโปรไฟล์', 'Goals in your profile'), 780, 1828],
      ],
      tags: 'profile onboarding target calories estimate percentage macro weight measurements โปรไฟล์ น้ำหนัก เปอร์เซ็นต์ คำนวณ เป้าหมาย',
      entries: [
        [
          t('เริ่มแบบที่สะดวก', 'Start with as much detail as you like'),
          t('สร้างโปรไฟล์ในเครื่องโดยไม่ต้องสมัครบัญชี ใส่ชื่อ รูป และคำแนะนำตัวสั้น ๆ ได้ เลือกให้แอปประเมิน กรอกเป้าเอง ตั้งแค่งบ หรือข้ามไปจดอาหารเลย อยากดูวิธีจดมื้อแรกอีกครั้งก็เปิดได้จากโปรไฟล์', 'Set up a local profile without signing up. Add a name, crop a picture and write a short bio. Choose guided estimates, enter your own targets, set just a budget or skip goals entirely. Replay the first-meal tour from Profile.'),
        ],
        [
          t('เลือกเป้าหมายและระดับกิจกรรม', 'Tell the app about your routine'),
          t('เลือกว่าจะลดไขมัน รักษาน้ำหนัก เพิ่มกล้ามเนื้อ ลดไขมันพร้อมเพิ่มกล้ามเนื้อ หรือดูแลสุขภาพโดยรวม เลือกระดับกิจกรรมและบอกว่าฝึกเวทบ่อยแค่ไหน น้ำหนักเป้าหมายจะใส่หรือข้ามก็ได้', 'Choose fat loss, weight maintenance, muscle gain, building muscle while losing fat, or general health. Pick an activity level and add your strength-training routine. A target weight is optional.'),
        ],
        [
          t('ดูค่าประเมินแล้วปรับเองได้', 'Adjust the starting estimate'),
          t('ผู้ใช้อายุ 19–64 ปีที่ข้อมูลเข้าเกณฑ์เลือกประเมินเฉพาะแคลอรีหรือรวมสารอาหารได้ ทุกเป้าหมายเริ่มจากพลังงานที่คาดว่าใช้เพื่อรักษาน้ำหนัก เลื่อนหรือพิมพ์เพื่อปรับค่าได้ น้ำหนักเป้าหมายไม่ได้เปลี่ยนแคลอรีให้อัตโนมัติ', 'Eligible adults aged 19–64 can estimate calories alone or include macros. The estimate starts with the calories to maintain your weight. Slide, type a different amount or reset the estimate. Choosing a target weight doesn’t automatically change your calories.'),
        ],
        [
          t('กำหนดโปรตีน คาร์บ และไขมัน', 'Choose percentages or grams'),
          t('ใช้ค่าที่คำนวณจากข้อมูลของคุณ เลือกสัดส่วนแบบสมดุล โปรตีนสูง คาร์บต่ำ หรือเน้นความอึด หรือตั้งเปอร์เซ็นต์เองเพื่อดูว่าเท่ากับกี่กรัม ถ้ากรอกเป็นกรัมเองก็เว้นช่องที่ไม่อยากติดตามได้', 'Use personalized macros, pick Balanced, High protein, Lower carb or Endurance, or set custom percentages and preview the grams. In manual mode, set individual gram targets and leave others blank.'),
        ],
        [
          t('พักไว้แล้วกลับมาแก้ทีหลัง', 'Review before changing your goals'),
          t('ใช้ไม้บรรทัดหรือพิมพ์ส่วนสูงและน้ำหนัก เลือกหน่วยเมตริกหรืออิมพีเรียลได้ บันทึกแบบร่างไว้ก่อนแล้วค่อยเทียบกับเป้าปัจจุบัน เมื่อแก้ข้อมูลร่างกาย จะใช้เป้าเดิมหรือคำนวณใหม่ก็ได้', 'Use metric or imperial units and type or slide to set height and weight. Body fat is optional. Pause setup and compare the draft with your current goals later. Update or remove personal details from Profile, and choose whether to recalculate after a change.'),
        ],
      ],
    },
    {
      id: 'recaps', glyph: 'chart', name: t('สรุปและข้อมูลเชิงลึก', 'Recaps & insights'),
      title: t('จากมื้อเดียวไปจนถึงภาพรวมทั้งเดือน', 'Look back at a day, a week or a month'),
      screens: [
        ['insights', t('สรุปและข้อค้นพบ', 'Recaps and discoveries'), 780, 1688],
        ['day', t('สรุปรายวัน', 'Daily recap'), 780, 1688],
        ['cost', t('ราคามื้อกลางวัน', 'Lunch price history'), 780, 1828],
        ['saved', t('สรุปที่บันทึกไว้', 'Saved recaps'), 780, 1688],
      ],
      tags: 'recap daily weekly monthly history report protein cost meals spending trend สรุป ประวัติ รายสัปดาห์ รายเดือน แนวโน้ม โปรตีน',
      entries: [
        [
          t('เปิดดูทีละมื้อ', 'Open a daily receipt'),
          t('ดูแคลอรี สารอาหาร ค่าอาหาร และรายการที่ยังขาดข้อมูลของวันนั้น แตะมื้อเพื่อดูรายละเอียดหรือแก้ไขรายการจริง ย้อนเลือกวันอื่นได้โดยไม่ต้องไล่เลื่อนหาทีละมื้อ', 'Review meals, nutrition, spending and incomplete prices for a day. Tap a meal to inspect it or edit the original entry from a live recap. Pick an earlier date to revisit it.'),
        ],
        [
          t('ดูทั้งสัปดาห์หรือทั้งเดือน', 'Compare longer periods'),
          t('ดูยอดรวมและค่าเฉลี่ยของวันที่บันทึกไว้ในสัปดาห์ เปิดปฏิทินรายเดือนเพื่อดูทั้งวันที่จดและวันที่เว้นไว้ บันทึกสำเนาสรุปไว้เปิดดูหรือแชร์ทีหลังได้', 'Review weekly totals and averages for days you logged. The monthly calendar also shows days without entries. Save a dated snapshot to revisit or share later. Removing a saved copy leaves your diary intact.'),
        ],
        [
          t('ดูว่ามื้อไหนได้โปรตีนคุ้มกว่า', 'Compare the cost of protein'),
          t('เมื่อมื้อมีราคาครบและมีข้อมูลโปรตีน แอปจะเปรียบเทียบราคาต่อกรัมในสกุลเงินเดียวกัน เปิดดูมื้อที่นำมาคำนวณได้', 'Protein on a Budget compares meals with known protein and complete prices in the same currency. Open the comparison to see the entries behind it.'),
        ],
        [
          t('สังเกตเมนูที่กินบ่อย', 'Spot your habits'),
          t('พอมีข้อมูลมากพอ คุณจะเห็นเมนูที่กินบ่อย อาหารที่มักสั่งคู่กัน ราคาเฉลี่ยของมื้อกลางวัน หรือสัดส่วนเงินที่ใช้ไปกับมื้อเย็น', 'As you log more meals, look for frequent foods, combinations you order together, average lunch prices and the share of spending that goes toward dinner. What appears depends on your entries.'),
        ],
      ],
    },
    {
      id: 'sharing', glyph: 'camera', name: t('แต่งรูปและแชร์', 'Create & share'),
      title: t('ทำสรุปมื้ออาหารไว้ดูหรือแชร์', 'Turn your meal diary into a picture'),
      screens: [
        ['sticker', t('สติกเกอร์มาสคอต', 'Mascot sticker'), 780, 1828],
        ['timeline', t('มื้ออาหารตามเวลา', 'Meal timeline'), 780, 1828],
        ['rings', t('วงแหวนความคืบหน้า', 'Progress rings'), 780, 1828],
        ['weekly', t('ใบเสร็จรายสัปดาห์', 'Weekly receipt'), 780, 1828],
        ['calendar', t('ปฏิทินรายเดือน', 'Monthly calendar'), 780, 1828],
        ['arrange', t('เลือกรูปสำหรับสรุป', 'Pick photos to share'), 780, 1828],
      ],
      tags: 'photo collage instagram stories LINE share image export png sticker mascot รูปภาพ แชร์ สติกเกอร์ มาสคอต',
      entries: [
        [
          t('เลือกรูปโปรดได้ถึง 8 รูป', 'Pick up to eight photos'),
          t('เปิดสรุปช่วงที่ต้องการแล้วเลือกแชร์ เลือกรูปจากมื้อที่บันทึกไว้ ถ่ายใหม่ หรือเพิ่มจากคลังรูป ลากตัวเลขไปตรงที่อ่านง่าย แล้วใช้สองนิ้วปรับขนาด ถ้าจัดพลาดก็ย้อนกลับได้', 'Open a recap and choose Share. Use meal photos from that period, take a new one or pick from your gallery. Drag the stats to a clear spot, pinch to resize and undo a change if you need to.'),
        ],
        [
          t('เลือกแบบที่เล่าเรื่องได้ตรงใจ', 'Choose what to highlight'),
          t('สรุปรายวันมีทั้งไทม์ไลน์มื้ออาหาร ใบเสร็จย่อ สถิติรายวัน วงแหวน และสติกเกอร์มาสคอต ลองกราฟแท่งหรือสรุปทีละวันสำหรับหนึ่งสัปดาห์ ส่วนรายเดือนมีทั้งปฏิทินและแบบจุด มีใบเสร็จสำหรับทั้งสัปดาห์และเดือนด้วย', 'For a day, choose a meal timeline, mini receipt, daily stats, progress rings or a mascot sticker. Show a week as bars or seven individual days, and a month as a calendar or dots. Weekly and monthly receipts work well for totals.'),
        ],
        [
          t('แชร์เฉพาะที่อยากให้เห็น', 'Decide which details to share'),
          t('เลือกสีตัวอักษร เพิ่มมาสคอต หรือซ่อนค่าใช้จ่ายในแบบที่รองรับ ถ้าจะแต่งต่อในแอปอื่น ให้บันทึกข้อความและภาพประกอบเป็น PNG พื้นหลังโปร่งใส', 'Pick light or dark lettering, add the mascot or hide spending where the layout allows it. Export a transparent PNG to put the lettering and graphics over your own background.'),
        ],
        [
          t('เก็บลงเครื่องหรือส่งให้เพื่อน', 'Save a copy or send it to friends'),
          t('บันทึกรูปลงมือถือได้เลย ถ้าอยากแชร์ ให้เลือกแอปที่ติดตั้งไว้ผ่านเมนูแชร์ของ Android เช่น LINE หรือ Instagram Stories แล้วตรวจอีกครั้งก่อนโพสต์', 'Save the finished image to your phone. To share it, choose an available app such as LINE or Instagram Stories from Android’s sharing options. You decide when to post.'),
        ],
      ],
      link: ['#kw-recaps', t('ลองเปลี่ยนแบบสรุป', 'Try the recap demo')],
    },
    {
      id: 'progress', glyph: 'award', name: t('สถิติและความสำเร็จ', 'Records & badges'),
      title: t('ย้อนดูวันที่ทำสถิติได้', 'See the meals behind your milestones'),
      screens: [
        ['badges', t('เหรียญที่ปลดล็อกแล้ว', 'Unlocked badges'), 780, 1828],
        ['first', t('เหรียญแรก', 'First Bite badge'), 780, 1828],
        ['streak', t('สถิติจดต่อเนื่อง', 'Logging streak'), 780, 1828],
      ],
      tags: 'badges achievements records progress streaks personal best trophy profile สถิติ รางวัล เหรียญ ต่อเนื่อง โปรไฟล์',
      entries: [
        [
          t('ดูความคืบหน้าในโปรไฟล์', 'Check your progress'),
          t('ดูว่าจดมาแล้วกี่วัน กี่มื้อ ลองอาหารไปกี่อย่าง และเก็บรูปไว้กี่รูป เปิดดูสถิติส่วนตัว เช่น จำนวนวันที่จดติดต่อกันนานที่สุด', 'Open Progress in your profile to see the days and meals you’ve logged, the different foods you’ve tried and the photos you’ve kept. Check your longest streak in personal records.'),
        ],
        [
          t('สังเกตสิ่งใหม่จากมื้อที่จด', 'Find a highlight from your diary'),
          t('แอปเลือกเรื่องเด่นจากสถิติที่เข้าเกณฑ์ได้ถึง 60 แบบ เรื่องเด่นประจำวันจะคงเดิมระหว่างที่อ่าน ถ้ามีสถิติใหม่ แอปจะแสดงให้เห็นก่อนเมื่อกลับมาอีกครั้ง', 'Your daily highlight comes from 60 possible records, depending on what you’ve logged. It stays in place while you read. A new personal best gets priority on your next visit.'),
        ],
        [
          t('เปิดดูมื้อที่ทำสถิติ', 'Revisit a personal best'),
          t('จำไม่ได้ว่ามื้อกลางวันไหนได้โปรตีนมากที่สุดใช่ไหม แตะสถิตินั้นเพื่อดูวันที่และรายการอาหารที่นำมาคิด หรือทำรูปสรุปเก็บไว้', 'Which lunch gave you the most protein? Open that record to find the date and meal behind it. You can also turn a record or discovery into a shareable image.'),
        ],
        [
          t('สะสมความสำเร็จ 30 แบบ', 'Collect 30 achievements'),
          t('ดูความคืบหน้า วันที่ปลดล็อก และมาสคอตขยับได้ เหรียญลับ 8 แบบจะเผยให้เห็นเมื่อแตะแจ้งเตือน กลับมาดูอีกครั้งหรือบันทึกรูปเหรียญที่ได้แล้วจากโปรไฟล์', 'See your progress, the date you earned each badge and its mascot animation. Eight badges stay secret until you tap to reveal them. Revisit an earned badge in your profile to save or share its card.'),
        ],
      ],
    },
    {
      id: 'widgets', glyph: 'bell', name: t('วิดเจ็ตและการเตือน', 'Widgets & reminders'),
      title: t('จดมื้อถัดไปจากหน้าจอหลัก', 'Log from your Android home screen'),
      screens: [
        ['today', t('วิดเจ็ตวันนี้', 'Today widget'), 704, 370],
        ['quick', t('วิดเจ็ตบันทึกด่วน', 'Quick Log widget'), 704, 370],
        ['reminders', t('เตือนให้จดมื้ออาหาร', 'Meal reminders'), 780, 1828],
        ['alerts', t('แจ้งเตือนสรุป', 'Recap schedule'), 780, 1828],
      ],
      tags: 'widgets quick log shortcuts alarm alerts notification reminders วิดเจ็ต เตือน แจ้งเตือน ทางลัด',
      entries: [
        [
          t('ดูยอดวันนี้ได้ทันที', 'Glance at Today'),
          t('แตะพื้นที่ว่างบนหน้าจอหลักค้างไว้ เปิดวิดเจ็ตแล้วเลือกกินเท่าไหร่ วิดเจ็ตวันนี้แสดงแคลอรี งบ และสารอาหาร แตะปุ่มมื้ออาหารเพื่อเริ่มจดได้ทันที', 'Long-press an empty spot on your home screen, open Widgets and look for KinTaoRai. Today shows calories, budget and macros. Tap the meal button to start logging.'),
        ],
        [
          t('จดเมนูประจำด้วยวิดเจ็ตบันทึกด่วน', 'Start with Quick Log'),
          t('แตะเมนูที่กินบ่อย หรือใช้ทางลัดเพื่อสแกน ค้นหา ถ่ายรูป หรือจดมื้อเดิมซ้ำ วิดเจ็ตทั้งสองแบบเริ่มที่ 4 × 2 ช่อง ปรับขนาดได้ รายการที่แสดงขึ้นอยู่กับพื้นที่', 'Pick a usual food or jump straight to scanning, search, a photo or a repeat meal. Both widgets start at 4 × 2 and adapt as you resize them. Smaller layouts show fewer shortcuts.'),
        ],
        [
          t('ตั้งเตือนแยกตามมื้อ', 'Set reminders around your day'),
          t('เลือกวันและเวลาแยกสำหรับมื้อเช้า กลางวัน เย็น และของว่าง แตะการแจ้งเตือนเพื่อไปจดมื้อนั้น พักการเตือนได้โดยไม่ต้องตั้งเวลาใหม่', 'Choose different days and times for breakfast, lunch, dinner and snacks. Tap a current reminder to log that meal. Pause reminders without losing your schedule.'),
        ],
        [
          t('เลือกเวลารับสรุป', 'Know when a recap is ready'),
          t('ตั้งเวลาตามนาฬิกาในเครื่อง สรุปรายสัปดาห์ออกวันอาทิตย์ ส่วนรายเดือนออกวันสุดท้ายของเดือน จุดสีส้มในแอปบอกว่ามีเรื่องใหม่ให้อ่าน แม้ปิดการแจ้งเตือนบนมือถือ', 'Choose a local time for recap alerts. Weekly recaps are due on Sunday and monthly ones on the last day of the month. An orange dot marks unread recaps and discoveries even if you turn off phone alerts.'),
        ],
      ],
    },
    {
      id: 'data', glyph: 'shield', name: t('การตั้งค่าและข้อมูล', 'Settings & data'),
      title: t('เก็บข้อมูลไว้กับตัว ย้ายเครื่องได้', 'Keep your diary when you change phones'),
      screens: [
        ['backup', t('ข้อมูลและการสำรอง', 'Data and backup'), 780, 1688],
        ['zip', t('สิ่งที่สำรองไว้', 'Inside a backup'), 780, 1828],
        ['restore', t('ตรวจข้อมูลก่อนกู้คืน', 'Review before restoring'), 780, 1828],
        ['csv', t('ส่งออกเป็น CSV', 'Export a spreadsheet'), 780, 1688],
        ['appearance', t('รูปแบบการแสดงผล', 'Appearance settings'), 780, 1828],
      ],
      tags: 'backup storage restore privacy export csv zip spreadsheet offline transfer language dark mode ข้อมูลส่วนตัว สำรอง กู้คืน ส่งออก ภาษา โหมดมืด ออฟไลน์',
      entries: [
        [
          t('เลือกภาษาและธีม', 'Make the app yours'),
          t('สลับภาษาไทยกับอังกฤษได้ตั้งแต่เริ่มใช้หรือในเมนูตั้งค่า เลือกโหมดสว่าง โหมดมืด หรือให้เปลี่ยนตามเครื่อง แอปรองรับการลดภาพเคลื่อนไหวตามการตั้งค่าของระบบ', 'Switch between Thai and English during setup or in Settings. Choose light, dark or your device theme. The app respects your system’s reduced motion preference.'),
        ],
        [
          t('จดได้แม้ไม่มีอินเทอร์เน็ต', 'Keep logging offline'),
          t('มื้ออาหารและรูปอยู่ในมือถือ ไม่ต้องสมัครบัญชี ค้นหา สแกน และอ่านฉลากในเครื่องได้ เปิดเมนูเกี่ยวกับแอปเพื่อดูเวอร์ชัน ที่มาของข้อมูลอาหาร หรือบันทึกสำเนาฐานข้อมูลบาร์โค้ด', 'Your diary and photos stay on your phone. Search, barcode lookup and label reading work on the device without an account. Open About to see food sources, check your app version or save a copy of the barcode database.'),
        ],
        [
          t('สำรองก่อนย้ายเครื่อง', 'Make a backup before you switch'),
          t('ในการตั้งค่า เปิดข้อมูลและการสำรอง ตรวจรายการแล้วบันทึกไฟล์ ZIP ที่มีมื้ออาหาร รูป โปรไฟล์ เป้าหมาย เมนูที่เพิ่มเอง และการตั้งค่า เก็บไฟล์ไว้ในที่ปลอดภัยเพราะไฟล์ไม่มีรหัสผ่าน', 'In Settings, open Data & backup. Review the contents and save a ZIP with meals, photos, profile, goals, custom foods and settings. Keep it somewhere private. The file has no password.'),
        ],
        [
          t('ตรวจข้อมูลก่อนกู้คืน', 'Check before you restore'),
          t('ย้ายไฟล์ ZIP ไปเครื่องใหม่แล้วเลือกกู้คืนตอนเริ่มใช้หรือในเมนูตั้งค่า แอปจะแสดงสิ่งที่จะเปลี่ยน การกู้คืนจะแทนที่ข้อมูลในเครื่อง จึงควรสำรองข้อมูลเดิมไว้ก่อน', 'Move the ZIP to your new phone and open it during setup or in Settings. Review what will change. Restoring replaces the diary on that device, so back it up first if you want to keep it.'),
        ],
        [
          t('นำรายการไปใช้ในตาราง', 'Open your meals in a spreadsheet'),
          t('เลือกทุกวันหรือระบุช่วงวันที่ แอปจะรวมไฟล์ CSV สองไฟล์ไว้ใน ZIP เดียว แยกสรุปมื้อกับรายการอาหาร ไฟล์นี้ไม่มีรูปหรือรายละเอียดโปรไฟล์ หากต้องการกู้คืนข้อมูลให้ใช้ไฟล์ ZIP', 'Export all dates or a date range as a ZIP containing separate CSV files for meals and individual foods. They leave out photos and profile details. Use the backup ZIP to restore the app.'),
        ],
        [
          t('ลบข้อมูลเมื่อเลิกใช้', 'Remove your data'),
          t('ล้างข้อมูลแอปในการตั้งค่า Android เพื่อลบสมุดบันทึกในเครื่อง ถ้าอยากลบไฟล์ที่ส่งออกและรูปที่บันทึกไว้ด้วย ให้ลบแยกจากที่เก็บไฟล์', 'Clear app data in Android settings to erase the local diary. If you also want to remove saved images, exports or backup files, delete those copies separately.'),
        ],
      ],
      link: ['privacy/', t('อ่านนโยบายความเป็นส่วนตัว', 'Read the privacy policy')],
    },
  ];
}
