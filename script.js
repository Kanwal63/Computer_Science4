document.addEventListener('DOMContentLoaded', () => {

    const questions_data = [
        // Chapter 4: System Troubleshooting - 100 Questions
        {"question": "What is the first step in the systematic process of troubleshooting?", "urdu_question": "مسئلہ حل کرنے کے منظم عمل میں پہلا قدم کیا ہے؟", "options": ["Establish a Theory of Probable Cause", "Implement the Solution", "Identify Problem", "Document Findings"], "answer": "Identify Problem"},
        {"question": "Why is effective troubleshooting important for maintaining systems?", "urdu_question": "سسٹمز کو برقرار رکھنے کے لیے مؤثر ٹربل شوٹنگ کیوں اہم ہے؟", "options": ["It helps save money on repairs", "It prevents the need for professional help", "It ensures systems operate smoothly and efficiently", "It allows for more frequent system updates"], "answer": "It ensures systems operate smoothly and efficiently"},
        {"question": "Which step involves coming up with a theory about what might be causing a problem?", "urdu_question": "کس قدم میں مسئلے کی ممکنہ وجہ کے بارے میں ایک نظریہ قائم کرنا شامل ہے؟", "options": ["Test the Theory", "Establish a Theory of Probable Cause", "Implement the Solution", "Verify Full System Functionality"], "answer": "Establish a Theory of Probable Cause"},
        {"question": "After implementing a solution, what is the next step in the troubleshooting process?", "urdu_question": "حل کو نافذ کرنے کے بعد، ٹربل شوٹنگ کے عمل میں اگلا قدم کیا ہے؟", "options": ["Document Findings", "Test the Theory", "Verify Full System Functionality", "Establish a Plan of Action"], "answer": "Verify Full System Functionality"},
        {"question": "Which of the following is an example of identifying a problem in troubleshooting?", "urdu_question": "درج ذیل میں سے کون سا ٹربل شوٹنگ میں مسئلے کی شناخت کی مثال ہے؟", "options": ["Testing a laptop battery by plugging in the power cord", "Coming up with a plan to replace a laptop battery", "Noticing that a laptop does not turn on when the power button is pressed", "Writing down that a laptop battery was replaced"], "answer": "Noticing that a laptop does not turn on when the power button is pressed"},
        {"question": "Why is documenting findings, actions, and outcomes important in troubleshooting?", "urdu_question": "ٹربل شوٹنگ میں نتائج، اقدامات اور آؤٹकमز کو دستاویز کرنا کیوں اہم ہے؟", "options": ["It helps solve problems faster", "It provides a record for future reference", "It allows for more efficient testing", "It ensures the solution is implemented correctly"], "answer": "It provides a record for future reference"},
        {"question": "What is the purpose of establishing a plan of action in troubleshooting?", "urdu_question": "ٹربل شوٹنگ میں ایکشن پلان قائم کرنے کا مقصد کیا ہے؟", "options": ["To identify the problem", "To verify full system functionality", "To determine the cause of the problem", "To decide on the steps needed to resolve the issue"], "answer": "To decide on the steps needed to resolve the issue"},
        {"question": "What does troubleshooting help prevent by quickly identifying and resolving issues?", "urdu_question": "مسائل کی فوری شناخت اور حل کے ذریعے ٹربل شوٹنگ کس چیز کو روکنے میں مدد کرتی ہے؟", "options": ["The need for professional help", "The need for software updates", "Downtime and lost productivity", "The need for regular maintenance"], "answer": "Downtime and lost productivity"},
        {"question": "Which of the following is an example of ensuring data integrity through troubleshooting?", "urdu_question": "درج ذیل میں سے کون سا ٹربل شوٹنگ کے ذریعے ڈیٹا کی سالمیت کو یقینی بنانے کی مثال ہے؟", "options": ["Identifying a software bug that causes incorrect database results", "Replacing a faulty printer", "Using a cooling pad to prevent laptop overheating", "Updating the operating system regularly"], "answer": "Identifying a software bug that causes incorrect database results"},
        {"question": "If an application freezes, what is a common first step to resolve it on Windows?", "urdu_question": "اگر کوئی ایپلیکیشن منجمد ہو جائے تو، ونڈوز پر اسے حل کرنے کا پہلا عام قدم کیا ہے؟", "options": ["Restart the computer", "Press Ctrl + Alt + Delete to open Task Manager", "Reinstall the application", "Update your drivers"], "answer": "Press Ctrl + Alt + Delete to open Task Manager"},
        {"question": "Restarting a computer can fix up to what percentage of all software issues?", "urdu_question": "کمپیوٹر کو دوبارہ شروع کرنے سے تمام سافٹ ویئر مسائل کا کتنا فیصد ٹھیک ہو سکتا ہے؟", "options": ["10%", "25%", "50%", "90%"], "answer": "50%"},
        {"question": "Loose or disconnected cables are a common type of which issue?", "urdu_question": "ڈھیلی یا منقطع کیبلز کس قسم کے مسئلے کی ایک عام قسم ہیں؟", "options": ["Software issue", "Hardware issue", "Network issue", "User error"], "answer": "Hardware issue"},
        {"question": "Proper ventilation for a computer helps prevent what problem?", "urdu_question": "کمپیوٹر کے لیے مناسب وینٹیلیشن کس مسئلے کو روکنے میں مدد کرتی ہے؟", "options": ["Software crashes", "Virus infections", "Overheating", "Slow internet"], "answer": "Overheating"},
        {"question": "Frequent system crashes and the 'Blue Screen of Death' (BSOD) are common signs of what hardware failure?", "urdu_question": "بار بار سسٹم کریش ہونا اور 'بلیو اسکرین آف ڈیتھ' (BSOD) کس ہارڈویئر کی ناکامی کی عام علامات ہیں؟", "options": ["CPU failure", "RAM failure", "Hard Drive failure", "Power Supply failure"], "answer": "RAM failure"},
        {"question": "What is the main benefit of regularly backing up your data?", "urdu_question": "اپنے ڈیٹا کا باقاعدگی سے بیک اپ لینے کا بنیادی فائدہ کیا ہے؟", "options": ["It makes your computer faster", "It protects against data loss", "It frees up storage space", "It prevents viruses"], "answer": "It protects against data loss"},
        {"question": "What is a strong password typically composed of?", "urdu_question": "ایک مضبوط پاس ورڈ عام طور پر کس چیز پر مشتمل ہوتا ہے؟", "options": ["Only lowercase letters", "A single dictionary word", "A mix of letters, numbers, and special characters", "Your name and birthdate"], "answer": "A mix of letters, numbers, and special characters"},
        {"question": "Why should you be cautious when using public Wi-Fi for sensitive transactions?", "urdu_question": "حساس لین دین کے لیے عوامی وائی فائی استعمال کرتے وقت آپ کو محتاط کیوں رہنا چاہیے؟", "options": ["It is usually very slow", "Public networks are often less secure", "It costs more to use", "It drains your battery faster"], "answer": "Public networks are often less secure"},
        {"question": "What is the purpose of 'Test the Theory' step in troubleshooting?", "urdu_question": "ٹربل شوٹنگ میں 'نظریہ کی جانچ' کے قدم کا مقصد کیا ہے؟", "options": ["To fix the problem", "To confirm if the suspected cause is correct", "To document the solution", "To create a plan"], "answer": "To confirm if the suspected cause is correct"},
        {"question": "What does 'downtime' mean in the context of computer systems?", "urdu_question": "کمپیوٹر سسٹمز کے تناظر میں 'ڈاؤن ٹائم' کا کیا مطلب ہے؟", "options": ["When the computer is turned off", "When a computer system is not operational", "The time it takes to download a file", "When the computer is in sleep mode"], "answer": "When a computer system is not operational"},
        {"question": "Regularly installing software updates is essential for:", "urdu_question": "سافٹ ویئر اپ ڈیٹس کو باقاعدگی سے انسٹال کرنا کس لیے ضروری ہے؟", "options": ["Getting new features only", "Improving performance only", "Maintaining system security", "Freeing up disk space"], "answer": "Maintaining system security"},
        {"question": "Which of these is NOT a step in the systematic troubleshooting process?", "urdu_question": "ان میں سے کون سا منظم ٹربل شوٹنگ کے عمل میں ایک قدم نہیں ہے؟", "options": ["Identify Problem", "Verify Functionality", "Purchase New Hardware", "Implement the Solution"], "answer": "Purchase New Hardware"},
        {"question": "An 'unresponsive peripheral' could be a:", "urdu_question": "ایک 'غیر ذمہ دار پیریفرل' ہو سکتا ہے:", "options": ["Frozen application", "Slow internet connection", "Keyboard that is not typing", "Corrupted file"], "answer": "Keyboard that is not typing"},
        {"question": "Using cable ties to organize computer wires is an example of good:", "urdu_question": "کمپیوٹر کی تاروں کو منظم کرنے کے لیے کیبل ٹائیز کا استعمال اچھی __ کی مثال ہے:", "options": ["Software management", "Data management", "Cable management", "Time management"], "answer": "Cable management"},
        {"question": "Tools like MemTest86 are used to diagnose problems with which component?", "urdu_question": "MemTest86 جیسے ٹولز کس جزو کے مسائل کی تشخیص کے لیے استعمال ہوتے ہیں؟", "options": ["Hard Drive", "CPU", "RAM", "Motherboard"], "answer": "RAM"},
        {"question": "Upgrading your computer's RAM can help improve its:", "urdu_question": "اپنے کمپیوٹر کی ریم کو اپ گریڈ کرنے سے اس کی __ کو بہتر بنانے میں مدد مل سکتی ہے:", "options": ["Graphics quality", "Multitasking performance", "Storage capacity", "Internet speed"], "answer": "Multitasking performance"},
        {"question": "What is malware?", "urdu_question": "مالویئر کیا ہے؟", "options": ["A type of computer hardware", "A physical defect in a component", "Malicious software designed to harm your computer", "A secure application"], "answer": "Malicious software designed to harm your computer"},
        {"question": "Using Google Drive or Dropbox for backups is an example of what kind of solution?", "urdu_question": "بیک اپ کے لیے گوگل ڈرائیو یا ڈراپ باکس کا استعمال کس قسم کے حل کی مثال ہے؟", "options": ["External storage device", "Cloud solution", "Local network backup", "Manual backup"], "answer": "Cloud solution"},
        {"question": "If a laptop doesn't turn on, a 'probable cause' could be:", "urdu_question": "اگر ایک لیپ ٹاپ آن نہیں ہوتا ہے، تو ایک 'ممکنہ وجہ' ہو سکتی ہے:", "options": ["The screen is too bright", "The keyboard is dirty", "A dead battery or faulty power cord", "The Wi-Fi is disconnected"], "answer": "A dead battery or faulty power cord"},
        {"question": "What is the final step of the systematic troubleshooting process?", "urdu_question": "منظم ٹربل شوٹنگ کے عمل کا آخری قدم کیا ہے؟", "options": ["Implement the Solution", "Verify Full System Functionality", "Test the Theory", "Document Findings, Actions, and Outcomes"], "answer": "Document Findings, Actions, and Outcomes"},
        {"question": "Troubleshooting helps extend the life of equipment by:", "urdu_question": "ٹربل شوٹنگ سامان کی زندگی کو کیسے بڑھانے میں مدد کرتی ہے؟", "options": ["Making it run faster", "Fixing small issues before they become big problems", "Installing more software", "Cleaning the exterior"], "answer": "Fixing small issues before they become big problems"},
        {"question": "Pressing and holding the power button to turn off a non-responsive computer is called a:", "urdu_question": "غیر ذمہ دار کمپیوٹر کو بند کرنے کے لیے پاور بٹن کو دبا کر رکھنے کو کیا کہتے ہیں؟", "options": ["Soft reset", "Normal shutdown", "Hard shutdown", "Sleep mode"], "answer": "Hard shutdown"},
        {"question": "Strange noises like clicking from your computer can indicate a failing:", "urdu_question": "آپ کے کمپیوٹر سے کلک کرنے جیسی عجیب آوازیں کس چیز کی ناکامی کی نشاندہی کر سکتی ہیں؟", "options": ["RAM", "Fan", "Hard Drive", "CPU"], "answer": "Hard Drive"},
        {"question": "SMART status checks are used to monitor the health of a:", "urdu_question": "SMART اسٹیٹس چیک کس کی صحت کی نگرانی کے لیے استعمال ہوتے ہیں؟", "options": ["CPU", "Hard Drive", "Operating System", "RAM"], "answer": "Hard Drive"},
        {"question": "Before replacing a hard drive, what is the most critical step?", "urdu_question": "ہارڈ ڈرائیو کو تبدیل کرنے سے پہلے، سب سے اہم قدم کیا ہے؟", "options": ["Buy the cheapest drive", "Back up your data", "Clean the computer case", "Update the software"], "answer": "Back up your data"},
        {"question": "Regularly deleting unnecessary files helps with:", "urdu_question": "غیر ضروری فائلوں کو باقاعدگی سے حذف کرنے سے کس میں مدد ملتی ہے؟", "options": ["Improving security", "Managing storage space", "Increasing internet speed", "Cooling the CPU"], "answer": "Managing storage space"},
        {"question": "Online resources like forums and tutorials are most useful for:", "urdu_question": "فورمز اور ٹیوٹوریلز جیسے آن لائن وسائل کس کے لیے سب سے زیادہ مفید ہیں؟", "options": ["Simple problems with easy fixes", "Finding solutions to more complex problems", "Backing up your data", "Running diagnostic tools"], "answer": "Finding solutions to more complex problems"},
        {"question": "What is a key part of effective communication when helping someone with a tech problem?", "urdu_question": "تکنیکی مسئلے میں کسی کی مدد کرتے وقت مؤثر مواصلات کا ایک اہم حصہ کیا ہے؟", "options": ["Solving the problem without talking", "Assuming you know the cause", "Asking questions to gather information", "Blaming the user for the problem"], "answer": "Asking questions to gather information"},
        {"question": "The WannaCry ransomware attack exploited a vulnerability in what?", "urdu_question": "وانا کرائی رینسم ویئر حملے نے کس چیز میں ایک کمزوری کا فائدہ اٹھایا؟", "options": ["Outdated antivirus software", "Weak passwords", "Older, unpatched Windows systems", "Faulty hardware"], "answer": "Older, unpatched Windows systems"},
        {"question": "What is data integrity?", "urdu_question": "ڈیٹا کی سالمیت کیا ہے؟", "options": ["The amount of data stored", "The speed of data transfer", "Ensuring data is accurate and reliable", "Backing up data to the cloud"], "answer": "Ensuring data is accurate and reliable"},
        {"question": "If your mouse is unresponsive, what is a simple first hardware check?", "urdu_question": "اگر آپ کا ماؤس غیر ذمہ دار ہے، تو پہلا سادہ ہارڈویئر چیک کیا ہے؟", "options": ["Reinstall the operating system", "Check the USB connection or batteries", "Run a virus scan", "Update the mouse software"], "answer": "Check the USB connection or batteries"},
        {"question": "The step 'Establish a Plan of Action' comes after which step?", "urdu_question": "'ایکشن پلان قائم کریں' کا قدم کس قدم کے بعد آتا ہے؟", "options": ["Identify Problem", "Implement the Solution", "Test the Theory to Determine the Cause", "Document Findings"], "answer": "Test the Theory to Determine the Cause"},
        {"question": "The term 'Tech Detective Work' is an analogy for:", "urdu_question": "'ٹیک جاسوسی کا کام' کس کے لیے ایک تشبیہ ہے؟", "options": ["Writing code", "Troubleshooting", "Data backup", "System upgrades"], "answer": "Troubleshooting"},
        {"question": "What does 'Verify Full System Functionality' mean?", "urdu_question": "'مکمل سسٹم کی فعالیت کی تصدیق کریں' کا کیا مطلب ہے؟", "options": ["Check that one part is working", "Ensure the problem is fully resolved and the system works properly", "Turn the computer on and off", "Document the problem"], "answer": "Ensure the problem is fully resolved and the system works properly"},
        {"question": "Placing a computer in a well-ventilated area helps with what?", "urdu_question": "کمپیوٹر کو ہوادار جگہ پر رکھنے سے کس چیز میں مدد ملتی ہے؟", "options": ["Preventing overheating", "Faster internet speeds", "Better software performance", "Protecting against viruses"], "answer": "Preventing overheating"},
        {"question": "What is the primary risk of not updating your operating system?", "urdu_question": "اپنے آپریٹنگ سسٹم کو اپ ڈیٹ نہ کرنے کا بنیادی خطرہ کیا ہے؟", "options": ["Losing new features", "Slower performance", "Security vulnerabilities", "Compatibility issues with old software"], "answer": "Security vulnerabilities"},
        {"question": "Which of these is a method for data backup?", "urdu_question": "ان میں سے کون سا ڈیٹا بیک اپ کا ایک طریقہ ہے؟", "options": ["Deleting old files", "Using an external hard drive", "Running a disk cleanup", "Installing new software"], "answer": "Using an external hard drive"},
        {"question": "When troubleshooting, why is it important to only change one thing at a time when testing a theory?", "urdu_question": "ٹربل شوٹنگ کرتے وقت، ایک نظریہ کی جانچ کرتے وقت ایک وقت میں صرف ایک چیز کو تبدیل کرنا کیوں اہم ہے؟", "options": ["It is faster", "To know exactly what change fixed the problem", "It is cheaper", "It is required by the software"], "answer": "To know exactly what change fixed the problem"},
        {"question": "Sharing your troubleshooting knowledge with others helps to:", "urdu_question": "اپنے ٹربل شوٹنگ کے علم کو دوسروں کے ساتھ بانٹنے سے کس میں مدد ملتی ہے؟", "options": ["Show off your skills", "Build a collaborative learning environment", "Make problems more complex", "Keep solutions secret"], "answer": "Build a collaborative learning environment"},
        {"question": "What does it mean to 'resolve' a computer issue?", "urdu_question": "کمپیوٹر کے مسئلے کو 'حل' کرنے کا کیا مطلب ہے؟", "options": ["To find the problem", "To fix the problem", "To document the problem", "To ignore the problem"], "answer": "To fix the problem"},
        {"question": "Which of the following is a software-related issue?", "urdu_question": "درج ذیل میں سے کون سا ایک سافٹ ویئر سے متعلق مسئلہ ہے؟", "options": ["A disconnected cable", "An overheating CPU", "An application freezing", "A cracked screen"], "answer": "An application freezing"},
        {"question": "Keeping a record of troubleshooting steps is useful for:", "urdu_question": "ٹربل شوٹنگ کے اقدامات کا ریکارڈ رکھنا کس لیے مفید ہے؟", "options": ["Future reference if the problem reoccurs", "Increasing computer speed", "Making the problem worse", "It has no use"], "answer": "Future reference if the problem reoccurs"},
        {"question": "How can troubleshooting save costs?", "urdu_question": "ٹربل شوٹنگ اخراجات کو کیسے بچا سکتی ہے؟", "options": ["By making you buy new equipment", "By reducing the need for expensive repairs or replacements", "By using more electricity", "By requiring special software"], "answer": "By reducing the need for expensive repairs or replacements"},
        {"question": "What is a 'software conflict'?", "urdu_question": "ایک 'سافٹ ویئر تنازعہ' کیا ہے؟", "options": ["When software needs an update", "When two applications cause system instability", "When a file is corrupted", "When a user makes an error"], "answer": "When two applications cause system instability"},
        {"question": "The 'quickest fix for a computer problem' is often to:", "urdu_question": "کمپیوٹر کے مسئلے کا 'تیز ترین حل' اکثر یہ ہوتا ہے کہ:", "options": ["Reinstall the OS", "Restart it", "Buy a new one", "Take it to a professional"], "answer": "Restart it"},
        {"question": "A key security measure to prevent unauthorized access is:", "urdu_question": "غیر مجاز رسائی کو روکنے کے لیے ایک کلیدی حفاظتی اقدام ہے:", "options": ["Using an easy password", "Creating and managing strong passwords", "Never updating software", "Sharing your account details"], "answer": "Creating and managing strong passwords"},
        {"question": "What is the main goal of troubleshooting?", "urdu_question": "ٹربل شوٹنگ کا بنیادی مقصد کیا ہے؟", "options": ["To identify a problem and find a quick solution", "To replace old hardware", "To install new software", "To make the system more complex"], "answer": "To identify a problem and find a quick solution"},
        {"question": "What does a reboot (restarting) do to a computer's memory?", "urdu_question": "ایک ریبوٹ (دوبارہ شروع کرنا) کمپیوٹر کی میموری کے ساتھ کیا کرتا ہے؟", "options": ["It adds more memory", "It clears the system's memory", "It saves the memory to the hard drive", "It damages the memory"], "answer": "It clears the system's memory"},
        {"question": "Which is an example of a peripheral device?", "urdu_question": "پیریفرل ڈیوائس کی مثال کون سی ہے؟", "options": ["CPU", "RAM", "Printer", "Motherboard"], "answer": "Printer"},
        {"question": "What can cause data corruption?", "urdu_question": "ڈیٹا کی خرابی کی وجہ کیا ہو سکتی ہے؟", "options": ["Regular backups", "Software bugs or hardware failures", "Strong passwords", "Good cable management"], "answer": "Software bugs or hardware failures"},
        {"question": "When you 'implement the solution,' what are you doing?", "urdu_question": "جب آپ 'حل کو نافذ کرتے ہیں'، تو آپ کیا کر رہے ہوتے ہیں؟", "options": ["Thinking about the problem", "Testing a theory", "Doing whatever is necessary to fix the problem", "Writing down the steps"], "answer": "Doing whatever is necessary to fix the problem"},
        {"question": "Regularly cleaning the vents and fans on a computer helps prevent:", "urdu_question": "کمپیوٹر کے وینٹ اور پنکھوں کو باقاعدگی سے صاف کرنے سے کس کو روکنے میں مدد ملتی ہے؟", "options": ["Viruses", "Overheating", "Data loss", "Software errors"], "answer": "Overheating"},
        {"question": "The process of identifying and fixing bugs in software or systems is called:", "urdu_question": "سافٹ ویئر یا سسٹمز میں کیڑوں کی شناخت اور انہیں ٹھیک کرنے کا عمل کیا کہلاتا ہے؟", "options": ["Installing", "Upgrading", "Debugging", "Troubleshooting"], "answer": "Troubleshooting"},
        {"question": "Which of these is a good practice for data management?", "urdu_question": "ان میں سے کون سا ڈیٹا مینجمنٹ کے لیے ایک اچھا عمل ہے؟", "options": ["Saving all files to the desktop", "Never deleting any files", "Deleting unnecessary files regularly", "Using the same password for everything"], "answer": "Deleting unnecessary files regularly"},
        {"question": "Which of these is NOT a common hardware issue?", "urdu_question": "ان میں سے کون سا ایک عام ہارڈویئر مسئلہ نہیں ہے؟", "options": ["Cable disconnection", "Overheating", "Application freezing", "Peripheral device failure"], "answer": "Application freezing"},
        {"question": "If your hard drive is failing, what is a good way to prevent data loss?", "urdu_question": "اگر آپ کی ہارڈ ڈرائیو ناکام ہو رہی ہے، تو ڈیٹا کے نقصان کو روکنے کا ایک اچھا طریقہ کیا ہے؟", "options": ["Restart the computer multiple times", "Shake the hard drive", "Replace it with a new one and restore from backup", "Ignore the problem"], "answer": "Replace it with a new one and restore from backup"},
        {"question": "The term 'cyber-attack' refers to an attack on:", "urdu_question": "'سائبر حملہ' کی اصطلاح کس پر حملے سے مراد ہے؟", "options": ["Physical hardware", "Computer systems and networks", "A single user", "A software company"], "answer": "Computer systems and networks"},
        {"question": "Which of these is a built-in help feature?", "urdu_question": "ان میں سے کون سی ایک بلٹ ان ہیلپ فیچر ہے؟", "options": ["A YouTube tutorial", "A Reddit forum", "A system's troubleshooting guide", "A friend's advice"], "answer": "A system's troubleshooting guide"},
        {"question": "Collaboration with peers on troubleshooting can lead to:", "urdu_question": "ٹربل شوٹنگ پر ساتھیوں کے ساتھ تعاون کس کا باعث بن سکتا ہے؟", "options": ["More problems", "Slower solutions", "Faster and more effective solutions", "Data loss"], "answer": "Faster and more effective solutions"},
        {"question": "Before testing a theory, you must first:", "urdu_question": "ایک نظریہ کی جانچ کرنے سے پہلے، آپ کو پہلے کیا کرنا چاہئے؟", "options": ["Buy a new computer", "Document the findings", "Establish a theory of probable cause", "Verify system functionality"], "answer": "Establish a theory of probable cause"},
        {"question": "Enhancing user experience is a benefit of:", "urdu_question": "صارف کے تجربے کو بڑھانا کس کا فائدہ ہے؟", "options": ["Good troubleshooting", "Ignoring problems", "Using old software", "Weak security"], "answer": "Good troubleshooting"},
        {"question": "Why is it important to use tools like CrystalDiskInfo?", "urdu_question": "CrystalDiskInfo جیسے ٹولز کا استعمال کیوں اہم ہے؟", "options": ["To check RAM health", "To monitor hard drive health", "To clean computer cables", "To update software"], "answer": "To monitor hard drive health"},
        {"question": "Which of the following helps to organize cables neatly?", "urdu_question": "درج ذیل میں سے کون کیبلز کو صفائی سے منظم کرنے میں مدد کرتا ہے؟", "options": ["Software updates", "More fans", "Cable ties or organizers", "A faster CPU"], "answer": "Cable ties or organizers"},
        {"question": "What is a 'software patch'?", "urdu_question": "ایک 'سافٹ ویئر پیچ' کیا ہے؟", "options": ["A new application", "A hardware repair", "An update to fix vulnerabilities or bugs", "A type of virus"], "answer": "An update to fix vulnerabilities or bugs"},
        {"question": "Backing up data to an external location protects against:", "urdu_question": "ڈیٹا کو بیرونی مقام پر بیک اپ کرنا کس کے خلاف حفاظت کرتا ہے؟", "options": ["Slow internet", "High electricity bills", "Hardware failure and accidental deletions", "Software updates"], "answer": "Hardware failure and accidental deletions"},
        {"question": "What is the primary goal of improving security in a computer system?", "urdu_question": "کمپیوٹر سسٹم میں سیکورٹی کو بہتر بنانے کا بنیادی مقصد کیا ہے؟", "options": ["To make it run faster", "To maintain confidentiality, integrity, and availability of data", "To add more features", "To make it look better"], "answer": "To maintain confidentiality, integrity, and availability of data"},
        {"question": "The step-by-step nature of troubleshooting ensures that you:", "urdu_question": "ٹربل شوٹنگ کی مرحلہ وار نوعیت اس بات کو یقینی بناتی ہے کہ آپ:", "options": ["Solve the problem quickly without thinking", "Don't overlook any potential issues", "Always buy new parts", "Can skip steps"], "answer": "Don't overlook any potential issues"},
        {"question": "If your printer is not working, what is a simple software-related check?", "urdu_question": "اگر آپ کا پرنٹر کام نہیں کر رہا ہے، تو ایک سادہ سافٹ ویئر سے متعلق چیک کیا ہے؟", "options": ["Check the ink levels", "Ensure it has paper", "Check the cable connection", "Update the printer drivers"], "answer": "Update the printer drivers"},
        {"question": "What does a password manager help you do?", "urdu_question": "ایک پاس ورڈ مینیجر آپ کو کیا کرنے میں مدد کرتا ہے؟", "options": ["Create weak passwords", "Share passwords with friends", "Keep track of strong, unique passwords", "Delete your accounts"], "answer": "Keep track of strong, unique passwords"},
        {"question": "Which of these is an example of a good backup strategy?", "urdu_question": "ان میں سے کون سی ایک اچھی بیک اپ حکمت عملی کی مثال ہے؟", "options": ["Saving a file twice in the same folder", "Emailing a file to yourself", "Regularly copying important files to an external drive and a cloud service", "Never saving your work"], "answer": "Regularly copying important files to an external drive and a cloud service"},
        {"question": "The 'Identify Problem' step is about:", "urdu_question": "'مسئلے کی شناخت' کا قدم کس کے بارے میں ہے؟", "options": ["Fixing the problem", "Recognizing that something is not working as it should", "Guessing the cause", "Buying new software"], "answer": "Recognizing that something is not working as it should"},
        {"question": "Keeping your computer's software up to date is a key part of:", "urdu_question": "اپنے کمپیوٹر کے سافٹ ویئر کو اپ ٹو ڈیٹ رکھنا کس کا ایک اہم حصہ ہے؟", "options": ["Hardware maintenance", "Data backup", "Security and maintenance", "Cable management"], "answer": "Security and maintenance"},
        {"question": "What is the main danger of downloading files from untrusted sources?", "urdu_question": "ناقابل اعتماد ذرائع سے فائلیں ڈاؤن لوڈ کرنے کا بنیادی خطرہ کیا ہے؟", "options": ["They take up too much space", "They might contain malware", "They are usually low quality", "They might not be compatible"], "answer": "They might contain malware"},
        {"question": "A systematic approach to troubleshooting is like being a:", "urdu_question": "ٹربل شوٹنگ کے لیے ایک منظم نقطہ نظر ایک __ کی طرح ہے:", "options": ["Doctor", "Detective", "Teacher", "Scientist"], "answer": "Detective"},
        {"question": "What is the benefit of labeling your cables?", "urdu_question": "اپنی کیبلز پر لیبل لگانے کا کیا فائدہ ہے؟", "options": ["It makes them look colorful", "It helps identify them easily", "It makes them more durable", "It improves their speed"], "answer": "It helps identify them easily"},
        {"question": "After reinstalling an application that was freezing, what should you do?", "urdu_question": "ایک ایپلیکیشن جو منجمد ہو رہی تھی، اسے دوبارہ انسٹال کرنے کے بعد آپ کو کیا کرنا چاہئے؟", "options": ["Delete it immediately", "Check for updates", "Never use it again", "Change its icon"], "answer": "Check for updates"},
        {"question": "What is a 'probable cause'?", "urdu_question": "ایک 'ممکنہ وجہ' کیا ہے؟", "options": ["The confirmed solution", "A guess about what might be causing the problem", "The final documentation", "The first step"], "answer": "A guess about what might be causing the problem"},
        {"question": "Which of the following is NOT a benefit of troubleshooting?", "urdu_question": "درج ذیل میں سے کون سا ٹربل شوٹنگ کا فائدہ نہیں ہے؟", "options": ["Preventing downtime", "Ensuring data integrity", "Enhancing performance", "Increasing the need for professional help"], "answer": "Increasing the need for professional help"},
        {"question": "Transferring large files to an external drive is a way to:", "urdu_question": "بڑی فائلوں کو ایک بیرونی ڈرائیو میں منتقل کرنا کس کا ایک طریقہ ہے؟", "options": ["Secure your data", "Manage storage space", "Speed up your internet", "Update your software"], "answer": "Manage storage space"},
        {"question": "Why should a hard shutdown be used only as a last resort?", "urdu_question": "ایک ہارڈ شٹ ڈاؤن کو صرف آخری حربے کے طور پر کیوں استعمال کیا جانا چاہئے؟", "options": ["It uses too much power", "It can cause data loss if programs are not closed properly", "It is very slow", "It can damage the power button"], "answer": "It can cause data loss if programs are not closed properly"},
        {"question": "Searching an error message on Google is an example of using:", "urdu_question": "گوگل پر ایک خرابی کا پیغام تلاش کرنا کس کا استعمال کرنے کی ایک مثال ہے؟", "options": ["Built-in help features", "Internet resources", "A diagnostic tool", "A collaborative tool"], "answer": "Internet resources"},
        {"question": "Cooling and overheating are critical issues related to a computer's:", "urdu_question": "کولنگ اور اوور ہیٹنگ کمپیوٹر کے __ سے متعلق اہم مسائل ہیں:", "options": ["Software", "CPU and hardware lifespan", "Internet connection", "Data security"], "answer": "CPU and hardware lifespan"}
    ];
    
    // State variables
    let questions = [];
    let current_question_index = 0;
    let score = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let userName = '';
    let userDetail = '';
    let userPhone = '';
    let timerId = null;

    // DOM Elements
    const allScreens = document.querySelectorAll('.screen');
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const nameEntry = document.getElementById('name-entry');
    const detailEntry = document.getElementById('detail-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeText = document.querySelector('.welcome-text');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const feedbackLabel = document.getElementById('feedback-label');

    const resultsSummary = document.getElementById('results-summary');
    const playAgainBtn = document.getElementById('play-again-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');
    
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = document.querySelector('.close-button');
    const recordDetails = document.getElementById('record-details');
    const printRecordBtn = document.getElementById('print-record-btn');

    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    function showScreen(screen) {
        allScreens.forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }
    
    function startQuiz() {
        userName = nameEntry.value.trim();
        userDetail = detailEntry.value.trim();
        userPhone = phoneEntry.value.trim();

        if (!userName || !userDetail || !userPhone) {
            alert("Please enter all details: Name, Class/Roll No, and Phone Number.\n(براہ کرم تمام تفصیلات درج کریں: نام، کلاس/رول نمبر، اور فون نمبر۔)");
            return;
        }
        
        current_question_index = 0;
        score = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;
        questions = shuffleArray(questions_data);
        
        welcomeText.textContent = `Welcome, ${userName}!`;
        scoreLabel.textContent = `Score: ${score}`;
        
        // Update title on quiz start
        document.querySelector('.subtitle').textContent = 'Chapter 4: System Troubleshooting';
        document.querySelector('.quiz-title').textContent = 'Chapter 4 Quiz';
        
        showScreen(quizScreen);
        displayQuestion();
    }

    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.innerHTML = "";
        optionsContainer.innerHTML = "";

        if (current_question_index < questions.length) {
            const q_data = questions[current_question_index];
            progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
            questionEng.textContent = q_data.question;
            questionUrdu.textContent = q_data.urdu_question;

            const shuffledOptions = shuffleArray(q_data.options);

            shuffledOptions.forEach(option => {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.textContent = option;
                button.addEventListener('click', () => selectAnswer(button, q_data.answer));
                optionsContainer.appendChild(button);
            });
        } else {
            showResults();
        }
    }

    function selectAnswer(selectedButton, correctAnswer) {
        document.querySelectorAll('.option-button').forEach(btn => btn.disabled = true);

        if (selectedButton.textContent === correctAnswer) {
            score++;
            correctAnswers++;
            selectedButton.classList.add('correct');
            feedbackLabel.innerHTML = `<span style="color: var(--correct-color);">Correct! (درست)</span>`;
        } else {
            incorrectAnswers++;
            selectedButton.classList.add('wrong');
            feedbackLabel.innerHTML = `<span style="color: var(--wrong-color);">Wrong! (غلط)</span><br><span style="color: var(--primary-text);">Correct was: ${correctAnswer}</span>`;
            document.querySelectorAll('.option-button').forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add('correct');
                }
            });
        }
        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 2500);
    }
    
    function nextQuestion() {
        current_question_index++;
        displayQuestion();
    }

    function showResults() {
        const percentage = (score / questions.length) * 100;
        resultsSummary.innerHTML = `
            You answered ${score} out of ${questions.length} questions correctly.<br>
            <span class="urdu">آپ نے ${questions.length} میں سے ${score} سوالات کے صحیح جواب دیے۔</span><br>
            <strong>Final Score: ${percentage.toFixed(2)}%</strong>
        `;
        showScreen(resultsScreen);
    }

    function showLoginScreen() {
        nameEntry.value = "";
        detailEntry.value = "";
        phoneEntry.value = "";
        // Update title on returning to main menu
        document.querySelector('.subtitle').textContent = 'Chapter 4: System Troubleshooting';
        showScreen(loginScreen);
    }

    function showRecordModal() {
        const totalAttempted = current_question_index;
        const percentage = (totalAttempted > 0) ? (score / totalAttempted) * 100 : 0;
        
        recordDetails.innerHTML = `
            <p><strong>Name (نام):</strong> ${userName}</p>
            <p><strong>Class/Roll No (کلاس/رول نمبر):</strong> ${userDetail}</p>
            <p><strong>Phone No (فون نمبر):</strong> ${userPhone}</p>
            <p><strong>Attempted (حل شدہ سوالات):</strong> ${totalAttempted}</p>
            <p class="correct"><strong>Correct (درست جوابات):</strong> ${correctAnswers}</p>
            <p class="wrong"><strong>Incorrect (غلط جوابات):</strong> ${incorrectAnswers}</p>
            <p><strong>Score (اسکور):</strong> ${score}</p>
            <p class="percentage"><strong>Percentage (فیصد):</strong> ${percentage.toFixed(2)}%</p>
        `;
        recordModal.style.display = "flex";
    }

    function printRecord() {
        const recordText = `Name: ${userName}\nClass/Roll No: ${userDetail}\nPhone No: ${userPhone}\n${recordDetails.innerText}`;
        const blob = new Blob([`Shaheen School & Coaching Center\n--- Player Quiz Record ---\nChapter 4: System Troubleshooting\n\n${recordText}`], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${userName}_ch4_quiz_record.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }
    
    // Event Listeners
    startQuizBtn.addEventListener('click', startQuiz);
    playAgainBtn.addEventListener('click', startQuiz);
    mainMenuBtn.addEventListener('click', showLoginScreen);
    
    viewRecordBtn.addEventListener('click', showRecordModal);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });
});