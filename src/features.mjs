// Order, anchors and examples are shared across languages. The whole guide is static HTML.
export function topics(t) {
  return [
    {
      id: 'meals', glyph: 'lunch', name: t('บันทึกมื้ออาหาร', 'Meal diary'),
      title: t('จดมื้อที่กิน วางแผนมื้อถัดไป', 'Log a meal or plan one ahead'),
      screens: [
        ['diary', t('อาหารที่จดวันนี้', 'Today’s diary'), 1080, 2400, 5],
        ['review', t('ตรวจรายการก่อนบันทึก', 'Review a meal'), 1080, 2400, 3],
        ['photos', t('รูปในมื้ออาหาร', 'Meal photos'), 1080, 2400, 6],
        ['details', t('รายละเอียดมื้อเช้า', 'Breakfast details'), 1080, 2400, 6],
        ['plan', t('มื้อที่วางแผนไว้', 'A planned meal'), 1080, 2400, 6],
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
      title: t('ค้นหาได้ทั้งชื่อเมนูและยี่ห้อ', 'Find foods by dish or brand'),
      screens: [
        ['lookup', t('ผลการค้นหากะเพราไก่', 'Chicken search results'), 1080, 2400, 5],
        ['brand-results', t('ค้นหาคิทแคทด้วยชื่อ', 'Search for KitKat by name'), 1080, 2400, 1],
        ['brand-portion', t('เลือกปริมาณจากซอง 35 กรัม', 'Choose a portion from a 35 g pack'), 1080, 2400, 1],
        ['custom-food', t('สร้างอาหารพร้อมรูปแนะนำ', 'Create food with suggested artwork'), 1080, 2400, 1],
        ['picker', t('เลือกรูปอาหาร', 'Choose artwork'), 1080, 2400, 1],
        ['browse', t('เลือกตามหมวด', 'Browse categories'), 1080, 2400, 3],
        ['recent', t('อาหารและมื้อล่าสุด', 'Recent foods and meals'), 1080, 2400, 5],
        ['identify', t('เลือกอาหารจากรูป', 'Match food to a photo'), 1080, 2400, 5],
      ],
      tags: 'KitKat Kit Kat คิทแคท ยี่ห้อ รูปอาหาร brand packaged foods products pixel art quick picks artwork catalog catalogue offline category database Thai search กะเพรา ฐานข้อมูล ออฟไลน์ หมวดหมู่',
      entries: [
        [
          t('เลือกเมนูให้ตรงกับที่กิน', 'Look up the right version'),
          t('พิมพ์ “กะเพรา” หรือ “pad kra pao” แล้วเลือกไก่ หมูสับ หมูกรอบ เนื้อ หรือกุ้ง ค้นหาได้ทั้งสองภาษาโดยไม่ต้องเปลี่ยนภาษาแอป แตะดูทั้งหมดเพื่อเปิดรายการที่ยาวขึ้น', 'Try “กะเพรา” or “pad kra pao” and choose chicken, minced pork, crispy pork, beef or shrimp. Search in either language without changing the menus. Tap View all for more matches.'),
        ],
        [
          t('พิมพ์ชื่อยี่ห้อได้เลย', 'Find a product without scanning'),
          t('ลองพิมพ์ “คิทแคท” หรือ “KitKat” แล้วเลือกรสและขนาดที่ตรงกับซอง แอปค้นหาสินค้าที่มีชื่อได้ 8,984 รายการโดยไม่ต้องเปิดกล้องหรือกรอกบาร์โค้ด ถ้าข้อมูลโภชนาการยังไม่ครบ ให้กรอกค่าจากฉลากได้เลย', 'Type “KitKat” or “คิทแคท” and choose the flavor and pack size you have. Search 8,984 named products offline without a camera or barcode. If nutrition facts are missing, enter them from the label.'),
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
        [
          t('เลือกรูปให้อาหารที่สร้างเอง', 'Pick a picture for your food'),
          t('พิมพ์ชื่ออาหาร เช่น ข้าวกะเพราเต้าหู้ แล้วแตะรูปที่ชอบจาก 5 รูปแนะนำ หรือเปิด “รูปทั้งหมด” เพื่อค้นหาและเลือกเอง เปลี่ยนกลับเป็น “อัตโนมัติ” ได้ รูปที่เลือกไม่มีผลต่อราคา ปริมาณ หรือคุณค่าทางโภชนาการ', 'Type a name like “Tofu basil rice” and pick one of five suggestions. Open All artwork to search, reuse a recent picture or switch back to Automatic. Your picture leaves the portion, price and nutrition facts unchanged.'),
        ],
      ],
      link: ['#kw-lookup', t('ลองค้นหาอาหาร', 'Try food search')],
    },
    {
      id: 'scan', glyph: 'scan', name: t('บาร์โค้ดและฉลาก', 'Barcodes & labels'),
      title: t('สแกนสินค้า แล้วอ่านฉลากต่อได้เลย', 'Scan the barcode, then the label if needed'),
      screens: [
        ['read', t('อ่านฉลากครบแล้ว', 'Label scan complete'), 1080, 2400, 2],
        ['found', t('พบสินค้าแล้ว', 'Barcode match'), 1080, 2400, 2],
        ['check', t('ตรวจข้อมูลโภชนาการ', 'Check nutrition facts'), 1080, 2400, 2],
        ['compare', t('ตรวจค่าที่อ่านได้ต่างกัน', 'Two possible readings'), 1080, 2400, 6],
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
        ['pack', t('คิดราคาตามที่กิน', 'Part of a pack'), 1080, 2400, 2],
        ['dish', t('ปริมาณต่อจาน', 'One plate of noodles'), 1080, 2400, 3],
        ['glass', t('ตั้งปริมาตรแก้ว', 'Set the glass size'), 1080, 2400, 6],
        ['egg', t('แก้จำนวนฟอง', 'Change the egg count'), 1080, 2400, 3],
        ['coffee', t('กาแฟไม่เต็มแก้ว', 'Part of a glass'), 1080, 2400, 3],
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
        ['home', t('ยอดคงเหลือวันนี้', 'Today’s balance'), 1080, 2400, 5],
        ['breakdown', t('แคลอรีแยกตามสารอาหาร', 'Calories by macro'), 1080, 2400, 3],
        ['date', t('เลือกวันที่', 'Pick a date'), 1080, 2400, 7],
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
      link: ['#kw-calendar', t('ลองเลือกวันที่ในปฏิทินใหม่', 'Try the new calendar')],
    },
    {
      id: 'budget', glyph: 'wallet', name: t('งบและสกุลเงิน', 'Budget & currency'),
      title: t('ตั้งงบให้เข้ากับแต่ละวัน', 'Make your budget fit your week'),
      screens: [
        ['history', t('ค่าอาหารย้อนหลัง', 'Spending history'), 1080, 2400, 7],
        ['daily', t('งบวันนี้', 'Daily budget'), 1080, 2400, 3],
        ['transfer', t('ย้ายงบข้ามวัน', 'Move money between days'), 1080, 2400, 3],
        ['carry', t('ยกยอดอัตโนมัติ', 'Automatic carryover'), 1080, 2400, 3],
        ['currency', t('เลือกสกุลเงิน', 'Choose a currency'), 1080, 2400, 6],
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
      id: 'goals', glyph: 'heart', name: t('แผนน้ำหนักและเป้าหมาย', 'Weight plans & goals'),
      title: t('เลือกเป้า แล้วดูแนวโน้มของคุณ', 'See how your plan changes over time'),
      screens: [
        ['weight-trend', t('แนวโน้มน้ำหนักและเป้าหมาย', 'Weight trend and goal'), 1080, 2400, 3],
        ['weight-target', t('ตั้งน้ำหนักเป้าหมายและเลือกจังหวะการลดน้ำหนัก', 'Weight loss goal and weekly pace'), 1080, 2400, 2],
        ['weight-maintain', t('รักษาน้ำหนักเดิม', 'Maintain your weight'), 1080, 2400, 2],
        ['weight-gain', t('ตั้งเป้าเพิ่มน้ำหนัก', 'Weight gain goal'), 1080, 2400, 2],
        ['weight-calories', t('แคลอรีและสารอาหารตามแผน', 'Calories and macros for your plan'), 1080, 2400, 2],
        ['weight-macros', t('เลือกวิธีตั้งเป้าสารอาหาร', 'Macro settings'), 1080, 2400, 6],
        ['weight-summary', t('ตรวจแผนก่อนบันทึก', 'Review before saving'), 1080, 2400, 2],
        ['weight-log', t('บันทึกน้ำหนัก', 'Log a weigh-in'), 1080, 2400, 6],
        ['weight-point', t('ดูน้ำหนักที่ชั่งในแต่ละวัน', 'Inspect a weigh-in'), 1080, 2400, 3],
        ['weight-reminder', t('เตือนให้ชั่งน้ำหนักทุกสัปดาห์', 'Optional weekly reminder'), 1080, 2400, 6],
        ['weight-review', t('ดูการปรับเป้าประจำสัปดาห์', 'Weekly plan update'), 1080, 2400, 3],
        ['weight-fixed', t('ใช้เป้าคงที่', 'Fixed targets'), 1080, 2400, 3],
        ['weight-today', t('ปรับแคลอรีเฉพาะวันนี้', 'Change calories for one day'), 1080, 2400, 3],
        ['weight-default', t('ตั้งเป้ารายวันใหม่', 'Set a new daily target'), 1080, 2400, 3],
        ['start-welcome', t('เลือกวิธีเริ่มต้น', 'Choose how to start'), 1080, 2400, 2],
        ['start-manual', t('ระบุเป้าเอง', 'Enter your own numbers'), 1080, 2400, 3],
        ['start-budget', t('ตั้งงบอย่างเดียว', 'Set only a budget'), 1080, 2400, 3],
        ['start-skip', t('เริ่มจดโดยไม่ตั้งเป้า', 'Start logging without goals'), 1080, 2400, 3],
      ],
      tags: 'profile onboarding target calories estimate percentage macro weight measurements adaptive fixed weigh-in reminders pace trend gain loss maintenance graph โปรไฟล์ น้ำหนัก เปอร์เซ็นต์ คำนวณ เป้าหมาย แผน ลด เพิ่ม คงที่ ชั่งน้ำหนัก กราฟ ปรับอัตโนมัติ',
      entries: [
        [
          t('เริ่มแบบที่สะดวก', 'Choose how to start'),
          t('ให้แอปช่วยคำนวณ ใส่เป้าของคุณเอง ตั้งแค่งบค่าอาหาร หรือข้ามไปจดมื้อแรกเลยก็ได้ จะใส่ชื่อ รูป และคำแนะนำตัวในโปรไฟล์ทีหลังก็ได้', 'Get an estimate, enter your own numbers, set only a food budget or skip straight to logging. You can add a name, photo and bio in Profile later.'),
        ],
        [
          t('อยากลด เพิ่ม หรือคงน้ำหนักไว้', 'Lose, gain or maintain'),
          t('เลื่อนเลือกน้ำหนักเป้าหมาย ถ้าต่างจากน้ำหนักตอนนี้ ให้เลือกว่าอยากลดหรือเพิ่มสัปดาห์ละเท่าไหร่ในหน้าเดียวกัน หากเลือกน้ำหนักเท่าเดิมก็ข้ามส่วนนี้ได้ ตัวเลขที่เลือกเป็นเป้าหมาย ผลจริงอาจต่างออกไป', 'Slide to your target weight. If it differs from your current weight, choose a weekly pace on the same screen. Keep your current weight to plan for maintenance. Your actual pace may vary.'),
        ],
        [
          t('ดูที่มาของเป้าแคลอรี', 'See where the numbers come from'),
          t('กรอกส่วนสูง น้ำหนัก และกิจกรรมที่ทำเป็นประจำ แอปจะแสดงพลังงานที่คาดว่าใช้เพื่อรักษาน้ำหนักและส่วนที่ปรับตามเป้าของคุณ ตรวจและแก้ตัวเลขได้ก่อนบันทึก', 'Use your measurements and usual activity to estimate maintenance calories. The app shows how your goal changes the estimate. Review or edit your daily target before saving.'),
        ],
        [
          t('เลือกได้ว่าจะติดตามอะไร', 'Choose your macros'),
          t('ติดตามเฉพาะแคลอรี หรือเพิ่มโปรตีน คาร์บ และไขมัน ใช้ค่าที่แอปคำนวณ เลือกสัดส่วนเป็นเปอร์เซ็นต์ หรือใส่จำนวนกรัมเองก็ได้', 'Track calories alone or add protein, carbs and fat. Use personalized targets, choose percentages or enter grams yourself.'),
        ],
        [
          t('ดูแนวโน้มจากวันที่ชั่งจริง', 'See the trend behind each weigh-in'),
          t('จดน้ำหนักวันไหนก็ได้ แตะจุดบนกราฟเพื่อดูค่าวันนั้น หรือดูย้อนหลัง 4 สัปดาห์ 3 เดือน 1 ปี หรือทั้งหมด แก้ไขรายการย้อนหลังและตั้งเตือนรายสัปดาห์ได้ แม้ไม่ได้ตั้งเป้าน้ำหนัก', 'Log any day in Profile. Tap a point to see that reading or compare four weeks, three months, a year or all your entries. Edit past readings and set an optional weekly reminder, even without a weight goal.'),
        ],
        [
          t('ปรับอัตโนมัติหรือคงเป้าเดิม', 'Adaptive or Fixed'),
          t('แบบปรับอัตโนมัติจะดูแนวโน้มทุกสัปดาห์แล้วปรับเป้าแคลอรีและสารอาหารตามความจำเป็น ถ้าข้อมูลยังไม่พอ แอปจะรอ ถ้าเปลี่ยนใจ ยกเลิกได้ก่อนเป้าใหม่เริ่มใช้ในวันถัดไป ส่วนแบบคงที่จะใช้เป้าเดิมจนกว่าคุณจะแก้เอง', 'Adaptive reviews your trend weekly and can update your calories and macros. It waits if there are too few readings. You can undo an update before it takes effect the next day. Fixed keeps your numbers until you change them.'),
        ],
        [
          t('เปลี่ยนแค่วันนี้ก็ได้', 'Change just one day'),
          t('ปรับแคลอรีเฉพาะวันที่เลือกจากหน้าแรก วันถัดไปจะกลับไปใช้แผนเดิม ถ้าตั้งเป้ารายวันใหม่ แผนจะเปลี่ยนเป็นแบบคงที่ เป้าของวันที่ผ่านมาไม่เปลี่ยน', 'Change one day from Home and your usual plan resumes the next day. Saving a new daily default switches the plan to Fixed. Earlier days keep their original targets.'),
        ],
        [
          t('เมื่อถึงเป้าหมาย', 'When you reach your goal'),
          t('ตรวจน้ำหนักที่บันทึกก่อน จากนั้นเลือกดูแผนรักษาน้ำหนัก ตั้งเป้าใหม่ หรือจดน้ำหนักต่อโดยไม่ตั้งเป้าก็ได้', 'Confirm the reading, then review a maintenance plan, set another target or keep logging without a goal.'),
        ],
      ],
    },
    {
      id: 'recaps', glyph: 'chart', name: t('สรุปและข้อมูลเชิงลึก', 'Recaps & insights'),
      title: t('จากมื้อเดียวไปจนถึงภาพรวมทั้งเดือน', 'Look back at a day, a week or a month'),
      screens: [
        ['day', t('ใบเสร็จสรุปรายวัน', 'Daily receipt'), 1080, 2400, 7],
        ['week-explorer', t('ดูแต่ละวันในสัปดาห์', 'A day in your week'), 1080, 2400, 7],
        ['spending-month', t('ปฏิทินค่าอาหาร', 'Monthly spending calendar'), 1080, 2400, 8],
        ['saved', t('สรุปที่บันทึกไว้', 'Saved recaps'), 1080, 2400, 7],
        ['insights', t('สรุปและสิ่งที่ค้นพบ', 'Recaps and discoveries'), 1080, 2400, 7],
        ['cost', t('ราคามื้อเช้า', 'Breakfast price history'), 1080, 2400, 6],
      ],
      tags: 'recap daily weekly monthly history report protein cost meals spending trend calendar receipt saved currency สรุปที่บันทึกไว้ ใบเสร็จ ปฏิทิน สรุป ประวัติ รายสัปดาห์ รายเดือน แนวโน้ม โปรตีน',
      entries: [
        [
          t('ดูทั้งวันในใบเสร็จเดียว', 'Read your day like a receipt'),
          t('ดูแคลอรีและค่าอาหารของแต่ละมื้อ แล้วเทียบยอดรวมกับเป้าและงบของวันนั้น ถ้าอยากแก้รายการ ให้แตะมื้อในสรุปของวันนั้นได้เลย', 'See what each meal cost and how many calories it added. Compare the totals with that day’s goals. Tap a meal in the live recap to edit it.'),
        ],
        [
          t('เลือกดูวันไหนก็ได้ในสัปดาห์', 'Pick a day in your week'),
          t('แตะวันในแถบด้านบนเพื่อดูมื้ออาหาร ค่าใช้จ่าย และแคลอรีของวันนั้น ยอดรวมและค่าเฉลี่ยทั้งสัปดาห์ยังอยู่ที่เดิม', 'Tap a date to see that day’s meals, spending and calories. Your weekly totals and averages stay in view as you switch days.'),
        ],
        [
          t('ดูค่าอาหารทั้งเดือน', 'Spot your biggest spending days'),
          t('ดูค่าอาหารบนปฏิทิน สีช่วยให้เห็นว่าวันไหนจ่ายมาก แตะวันที่เพื่อดูยอดเต็มพร้อมสกุลเงิน แอปแยกวันที่ไม่ได้จดออกจากมื้อที่ยังไม่ได้ใส่ราคา', 'The calendar highlights days when you spent more. Tap a date for the full amount and currency. You can tell a day with no meals logged from one with missing prices.'),
        ],
        [
          t('เก็บสรุปไว้ดูย้อนหลัง', 'Keep a copy'),
          t('เลือกปีแล้วกรองตามวัน สัปดาห์ เดือน หรือข้อมูลเชิงลึก ตัวเลขในสำเนาจะเหมือนตอนที่บันทึกไว้ แม้จะแก้มื้ออาหารทีหลัง ลบสำเนาได้โดยไม่ลบมื้ออาหาร', 'Filter saved recaps by year and type. A saved copy keeps its original figures, even if you edit your diary later. Deleting the copy leaves your meals intact.'),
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
        ['sticker', t('สติกเกอร์มาสคอต', 'Mascot sticker'), 1080, 2400, 2],
        ['timeline', t('มื้ออาหารตามเวลา', 'Meal timeline'), 1080, 2400, 2],
        ['rings', t('วงแหวนความคืบหน้า', 'Progress rings'), 1080, 2400, 2],
        ['weekly', t('ใบเสร็จรายสัปดาห์', 'Weekly receipt'), 1080, 2400, 2],
        ['calendar', t('ปฏิทินรายเดือน', 'Monthly calendar'), 1080, 2400, 2],
        ['arrange', t('เลือกรูปสำหรับสรุป', 'Pick photos to share'), 1080, 2400, 2],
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
        ['badges', t('ปลดล็อกครบ 30 เหรียญ', 'All 30 badges unlocked'), 1080, 2400, 7],
        ['collection', t('เหรียญทั้งหมด', 'Badge collection'), 1080, 2400, 3],
        ['first', t('แต่งสติกเกอร์เหรียญแรก', 'First Bite sticker studio'), 1080, 2400, 3],
        ['badge-note', t('เพิ่มรูปและข้อความ', 'A photo and a personal note'), 1080, 2400, 3],
        ['records', t('สถิติส่วนตัว', 'Personal records'), 1080, 2400, 7],
        ['record-lunch', t('มื้อกลางวันที่ได้โปรตีนสูงสุด', 'Highest-protein lunch'), 1080, 2400, 6],
        ['streak', t('ช่วงที่จดติดต่อกันนานที่สุด', 'Longest logging streak'), 1080, 2400, 6],
        ['milestones', t('วันสำคัญและยอดรวม', 'Milestones and totals'), 1080, 2400, 6],
      ],
      tags: 'badges achievements records progress streaks personal best trophy profile sticker studio notes milestones เหรียญ สติกเกอร์ ข้อความ สถิติ รางวัล ต่อเนื่อง โปรไฟล์',
      entries: [
        [
          t('ปลดล็อกครบแล้วดูอะไรต่อ', 'See all 30 achievements'),
          t('เปิดโปรไฟล์เพื่อดูเหรียญที่ได้ วันที่ปลดล็อก และมาสคอตของแต่ละเหรียญ เหรียญลับ 8 แบบจะเผยเมื่อแตะการแจ้งเตือน พอได้ครบ 30 เหรียญ จะเห็นมาสคอตชูถ้วยพร้อมเหรียญล่าสุด แตะดูทั้งหมดเพื่อย้อนดูเหรียญโปรดได้เสมอ', 'Open a badge in Profile to see its mascot in motion and the day you earned it. Eight badges stay secret until you tap their notifications. Once you unlock all 30, a trophy and your latest badges take center stage. Tap View all to revisit the collection.'),
        ],
        [
          t('แต่งรูปเหรียญในแบบของคุณ', 'Make a badge your own'),
          t('เลือกพื้นหลังหรือใช้รูปมื้อโปรด ลากและใช้สองนิ้วปรับขนาดสติกเกอร์ จะเขียนข้อความสั้น ๆ ด้วยก็ได้ ดูตัวอย่างก่อนบันทึกหรือแชร์', 'Choose a background or a meal photo. Drag the stickers into place, pinch to resize them and add a note if you like. Preview the image before saving or sharing.'),
        ],
        [
          t('ย้อนดูมื้อที่ทำสถิติ', 'Find the meal behind a record'),
          t('มื้อกลางวันมื้อไหนให้โปรตีนมากที่สุด แตะสถิติเพื่อดูเมนู ราคา และวันที่ ถ้าหลายมื้อทำสถิติได้เท่ากัน เลือกดูได้ทีละวัน', 'Which lunch had the most protein? Open the record to see the dish, price and date. If two meals tie, switch between their dates to compare them.'),
        ],
        [
          t('ดูวันที่จดติดต่อกัน', 'Look back at your longest streak'),
          t('เลือกวันในช่วงที่จดติดต่อกันเพื่อดูแต่ละมื้อ หรือเปิดดูวันสำคัญตั้งแต่มื้อแรกจนถึงวันที่จดครบ 100 วัน พร้อมยอดรวมทั้งหมด', 'Choose a date in your streak to revisit that day’s meals. Open Milestones and totals to find your first day, your 100th logged day and your all-time totals.'),
        ],
        [
          t('ค้นพบเรื่องเด่นของคุณ', 'Find a daily highlight'),
          t('แอปเลือกเรื่องเด่นจากสถิติที่เข้าเกณฑ์ได้ถึง 60 แบบ เรื่องเด่นจะอยู่ที่เดิมระหว่างที่อ่าน ถ้าทำสถิติใหม่ แอปจะแสดงให้เห็นก่อนเมื่อกลับมาอีกครั้ง', 'Your daily highlight comes from 60 possible records, depending on what you’ve logged. It stays in place while you read. A new personal best gets priority on your next visit.'),
        ],
      ],
    },
    {
      id: 'widgets', glyph: 'bell', name: t('วิดเจ็ตและการเตือน', 'Widgets & reminders'),
      title: t('จดมื้อถัดไปจากหน้าจอหลัก', 'Log from your Android home screen'),
      screens: [
        ['today', t('วิดเจ็ตวันนี้', 'Today widget'), 704, 370],
        ['quick', t('วิดเจ็ตบันทึกด่วน', 'Quick Log widget'), 704, 370],
        ['reminders', t('เตือนให้จดมื้ออาหาร', 'Meal reminders'), 1080, 2400, 3],
        ['alerts', t('แจ้งเตือนสรุป', 'Recap schedule'), 1080, 2400, 3],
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
        ['backup', t('ข้อมูลและการสำรอง', 'Data and backup'), 1080, 2400, 3],
        ['zip', t('สิ่งที่สำรองไว้', 'Inside a backup'), 1080, 2400, 3],
        ['restore', t('ตรวจข้อมูลก่อนกู้คืน', 'Review before restoring'), 1080, 2400, 2],
        ['csv', t('ส่งออกเป็น CSV', 'Export a spreadsheet'), 1080, 2400, 3],
        ['appearance', t('รูปแบบการแสดงผล', 'Appearance settings'), 1080, 2400, 6],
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

// The homepage, setup examples and feature gallery share one revision per capture.
export function screenSource([key, , width, height, revision], base, lang, tone) {
  const name = [key, lang, tone].join('-');
  const path = width > height ? name + '.png' : 'screens/' + name + '.webp';
  return base + 'assets/' + path + (revision ? '?v=' + revision : '');
}
