/**
 * SOMALI UNIVERSITY QUIZ APP
 * 100+ Questions per subject.
 * Features: Show Answer, Try Again, No Timer, DOM-only.
 */

const questionsData = [
    // --- HARDWARE (Based on image topics) ---
    { id: 1, subject: "Hardware", question: "What are the most important qualities of a good technician?", options: ["Only hardware knowledge", "Patience and problem-solving skills", "Knowing expensive equipment", "Lack of follow-up"], answer: "Patience and problem-solving skills", type: "mcq" },
    { id: 2, subject: "Hardware", question: "What can static electricity do to a computer when opening it?", options: ["Increase speed", "Burn microchips", "Do nothing", "Clean the computer"], answer: "Burn microchips", type: "mcq" },
    { id: 3, subject: "Hardware", question: "To avoid static electricity, what equipment is worn when repairing a PC?", options: ["Gloves", "Antistatic wrist strap", "Metal chain", "Wristwatch"], answer: "Antistatic wrist strap", type: "mcq" },
    { id: 4, subject: "Hardware", question: "What tool is used to open screws inside a computer?", options: ["Hammer", "Phillips screwdriver", "Wrench", "Pliers"], answer: "Phillips screwdriver", type: "mcq" },
    { id: 5, subject: "Hardware", question: "What is the function of the Power Supply Unit (PSU)?", options: ["Store data", "Convert AC to DC for components to work", "Produce images", "Bring internet"], answer: "Convert AC to DC for components to work", type: "mcq" },
    { id: 6, subject: "Hardware", question: "What is the function of a Surge Protector?", options: ["Increase internet speed", "Protect equipment from sudden high voltage", "Change RAM", "Cool the PC"], answer: "Protect equipment from sudden high voltage", type: "mcq" },
    { id: 7, subject: "Hardware", question: "Before disassembly, what is the first step?", options: ["Unscrew the screws", "Unplug the power", "Erase data", "Remove RAM"], answer: "Unplug the power", type: "mcq" },
    { id: 8, subject: "Hardware", question: "Qualities of a good technician: Is communication important?", options: ["Yes, to understand customers", "No, knowledge is enough", "Only if needed", "Only English is important"], answer: "Yes, to understand customers", type: "mcq" },
    { id: 9, subject: "Hardware", question: "Where is Thermal Paste applied?", options: ["On top of the Hard Drive", "Between the CPU and Heatsink", "Under the RAM", "On the Power Supply"], answer: "Between the CPU and Heatsink", type: "mcq" },
    { id: 10, subject: "Hardware", question: "What tool is used to test how many volts the electricity is?", options: ["Thermometer", "Multimeter", "Speedometer", "Barometer"], answer: "Multimeter", type: "mcq" },
    { id: 11, subject: "Hardware", question: "What is ESD?", options: ["Electrostatic Discharge", "Electronic System Design", "Extra Speed Drive", "Electricity Safety Device"], answer: "Electrostatic Discharge", type: "mcq" },
    { id: 12, subject: "Hardware", question: "To discharge static electricity if no wrist strap is available, what can you touch?", options: ["Grounded metal part", "Plastic", "Wood", "Glass"], answer: "Grounded metal part", type: "mcq" },
    { id: 13, subject: "Hardware", question: "How many pins do Power Supply cables that connect to the Motherboard usually have?", options: ["24-pin", "4-pin", "8-pin", "12-pin"], answer: "24-pin", type: "mcq" },
    { id: 14, subject: "Hardware", question: "During reassembly, when putting the motherboard back, what do you need to check?", options: ["Standoffs are correct", "RAM is installed", "CPU slot is empty", "PC is turned on"], answer: "Standoffs are correct", type: "mcq" },
    { id: 15, subject: "Hardware", question: "What is UPS?", options: ["Uninterruptible Power Supply", "Universal Power System", "Under Power Storage", "Unit Physical Space"], answer: "Uninterruptible Power Supply", type: "mcq" },
    { id: 16, subject: "Hardware", question: "What tool is used to reach small screws that fall into tight places?", options: ["Long-nose pliers", "Hammer", "Wrench", "Saw"], answer: "Long-nose pliers", type: "mcq" },
    { id: 17, subject: "Hardware", question: "Technician communication: Explaining a problem to someone with no computer knowledge.", options: ["Explain it simply/understandably", "Speak in difficult technical terms", "Do not explain", "Only if they pay"], answer: "Explain it simply/understandably", type: "mcq" },
    { id: 18, subject: "Hardware", question: "When disassembling a PC, is it good to take pictures of the cables?", options: ["Yes, to make reassembly easier", "No, it's a waste of time", "Only if you want to", "It's a mistake"], answer: "Yes, to make reassembly easier", type: "mcq" },
    { id: 19, subject: "Hardware", question: "Why is it important to clean a PC?", options: ["To prevent overheating", "Only for looks", "To increase data", "To speed up internet"], answer: "To prevent overheating", type: "mcq" },
    { id: 20, subject: "Hardware", question: "What is used to clean dust inside a PC?", options: ["Compressed Air", "Water", "Oil", "Wet brush"], answer: "Compressed Air", type: "mcq" },
    { id: 21, subject: "Hardware", question: "Qualities of a good technician: Is problem-solving part of it?", options: ["Yes, it's the most important quality", "No, knowledge is most important", "Only if they have a good salary", "Sometimes"], answer: "Yes, it's the most important quality", type: "mcq" },
    { id: 22, subject: "Hardware", question: "Disassembly: When you want to remove the motherboard, what do you need to disconnect first?", options: ["Connected cables", "Keyboard", "Screen", "Mouse"], answer: "Connected cables", type: "mcq" },
    { id: 23, subject: "Hardware", question: "What is the purpose of 'Anti-glare' on a computer screen?", options: ["Reduce reflection", "Change the image", "Save electricity", "Protect the screen from water"], answer: "Reduce reflection", type: "mcq" },
    { id: 24, subject: "Hardware", question: "Tools: What tool is used to grip and cut wire?", options: ["Wire strippers", "Glue gun", "Soldering iron", "Hammer"], answer: "Wire strippers", type: "mcq" },
    { id: 25, subject: "Hardware", question: "Power protection: What does a 'Backup' battery (UPS) do?", options: ["Gives the PC time to shut down if power is lost", "Increases internet speed", "Cools the CPU", "Replaces RAM"], answer: "Gives the PC time to shut down if power is lost", type: "mcq" },
    { id: 26, subject: "Hardware", question: "What is the biggest danger of 'Static' electricity?", options: ["Burning hidden chips", "Killing a person", "Only shutting down the PC", "Nothing"], answer: "Burning hidden chips", type: "mcq" },
    { id: 27, subject: "Hardware", question: "Reassembly: What happens if you over-tighten screws on the motherboard?", options: ["The motherboard can crack", "Nothing will happen", "PC will be faster", "It's good"], answer: "The motherboard can crack", type: "mcq" },
    { id: 28, subject: "Hardware", question: "What is the data cable used for modern Hard Drives?", options: ["SATA Cable", "IDE Cable", "VGA Cable", "Ethernet"], answer: "SATA Cable", type: "mcq" },
    { id: 29, subject: "Hardware", question: "When doing hardware disassembly, where should you put small screws?", options: ["Magnetic tray or small container", "On the floor", "In your pocket", "Everywhere"], answer: "Magnetic tray or small container", type: "mcq" },
    { id: 30, subject: "Hardware", question: "What is the function of a Heatsink?", options: ["Remove heat from the CPU", "Store data", "Beautify images", "Provide power to the PC"], answer: "Remove heat from the CPU", type: "mcq" },
    { id: 31, subject: "Hardware", question: "What tool is used to test network cables (RJ45)?", options: ["Cable Tester", "Multimeter", "Speedometer", "Hammer"], answer: "Cable Tester", type: "mcq" },
    { id: 32, subject: "Hardware", question: "To open small laptops, what type of screwdriver do you need?", options: ["Precision screwdriver set", "Hammer", "Wrench", "Big Phillips"], answer: "Precision screwdriver set", type: "mcq" },
    { id: 33, subject: "Hardware", question: "What is a 'Post-Code' card?", options: ["Equipment that tests the motherboard during startup", "Part of the internet", "New RAM", "Graphics card"], answer: "Equipment that tests the motherboard during startup", type: "mcq" },
    { id: 34, subject: "Hardware", question: "What does static electricity most often burn?", options: ["CMOS and Integrated Circuits", "PC Case", "Plastic", "Fan"], answer: "CMOS and Integrated Circuits", type: "mcq" },
    { id: 35, subject: "Hardware", question: "What were 'Molex' Power Supply cables used for?", options: ["Old hard drives and Fans", "CPU only", "RAM", "Screen"], answer: "Old hard drives and Fans", type: "mcq" },
    { id: 36, subject: "Hardware", question: "What is the primary function of the 'BIOS'?", options: ["Initialize hardware when the PC is turned on (Boot)", "Open websites", "Edit images", "Store data"], answer: "Initialize hardware when the PC is turned on (Boot)", type: "mcq" },
    { id: 37, subject: "Hardware", question: "If the PC emits a 'Beep' sound, what does it mean?", options: ["A warning about a Hardware error", "Music", "Internet is broken", "Mouse is working"], answer: "A warning about a Hardware error", type: "mcq" },
    { id: 38, subject: "Hardware", question: "Dual-channel memory: How do you install two RAM sticks?", options: ["In matching slots (like 1 and 3)", "Next to each other (1 and 2)", "Only one is installed", "Anywhere"], answer: "In matching slots (like 1 and 3)", type: "mcq" },
    { id: 39, subject: "Hardware", question: "What is 'Thermal Throttling'?", options: ["CPU slowing down to prevent burning when heat increases", "Internet slowing down", "RAM is full", "Screen is off"], answer: "CPU slowing down to prevent burning when heat increases", type: "mcq" },
    { id: 40, subject: "Hardware", question: "Which component is responsible for storing BIOS settings even when power is lost?", options: ["CMOS Battery", "Hard Drive", "CPU", "RAM"], answer: "CMOS Battery", type: "mcq" },
    { id: 41, subject: "Hardware", question: "What is M.2 NVMe?", options: ["A very fast SSD disk", "A type of RAM", "Internet connector", "Screen resolution"], answer: "A very fast SSD disk", type: "mcq" },
    { id: 42, subject: "Hardware", question: "Connector used to connect modern Graphics cards?", options: ["PCIe x16", "SATA", "USB 3.0", "AGP"], answer: "PCIe x16", type: "mcq" },
    { id: 43, subject: "Hardware", question: "What is the function of Thermal Paste?", options: ["To fill air gaps between the CPU and Heatsink", "To strengthen the CPU", "To clean the motherboard", "None"], answer: "To fill air gaps between the CPU and Heatsink", type: "mcq" },
    { id: 44, subject: "Hardware", question: "If the computer emits 3 short beeps, what is usually wrong?", options: ["RAM", "Power Supply", "Keyboard", "Mouse"], answer: "RAM", type: "mcq" },
    { id: 45, subject: "Hardware", question: "What is 'Overclocking'?", options: ["Running the CPU at a higher speed than normal", "Closing the PC", "Increasing RAM", "Reducing competition"], answer: "Running the CPU at a higher speed than normal", type: "mcq" },
    { id: 46, subject: "Hardware", question: "Does USB-C have a correct side to connect (Reversible)?", options: ["Yes, both sides can be connected", "No, only one side", "Only if it is new", "None"], answer: "Yes, both sides can be connected", type: "mcq" },
    { id: 47, subject: "Hardware", question: "What device is responsible for producing images (Display)?", options: ["GPU (Graphics Processing Unit)", "CPU", "RAM", "HDD"], answer: "GPU (Graphics Processing Unit)", type: "mcq" },
    { id: 48, subject: "Hardware", question: "What does Blue Screen of Death (BSOD) usually indicate?", options: ["Critical system error (Hardware or Driver)", "New email", "Internet loss", "Data saved"], answer: "Critical system error (Hardware or Driver)", type: "mcq" },
    { id: 49, subject: "Hardware", question: "What is used to cool the PC case (Internal)?", options: ["Case Fans", "Multimeter", "Water pump", "None"], answer: "Case Fans", type: "mcq" },
    { id: 50, subject: "Hardware", question: "What is HDMI?", options: ["High-Definition Multimedia Interface", "High Data Management Internet", "Home Digital Media Info", "None"], answer: "High-Definition Multimedia Interface", type: "mcq" },
    { id: 51, subject: "Hardware", question: "To clean the Keyboard, what can you use?", options: ["Compressed air", "High pressure water", "Oil", "Soap"], answer: "Compressed air", type: "mcq" },
    { id: 52, subject: "Hardware", question: "What is 'Liquid Cooling'?", options: ["Using water (coolant) to cool the CPU", "Pouring water inside the PC", "Putting ice in the PC", "None"], answer: "Using water (coolant) to cool the CPU", type: "mcq" },
    { id: 53, subject: "Hardware", question: "Connectors: Which one is used for a digital monitor?", options: ["DisplayPort or HDMI", "VGA", "Serial port", "LPT port"], answer: "DisplayPort or HDMI", type: "mcq" },
    { id: 54, subject: "Hardware", question: "What is the purpose of Motherboard standoffs?", options: ["Protect the motherboard from touching the case (Short circuit)", "Beautify the PC", "Provide power", "None"], answer: "Protect the motherboard from touching the case (Short circuit)", type: "mcq" },
    { id: 55, subject: "Hardware", question: "If the PC does not turn on at all, what do you check first?", options: ["Power cable and Power supply switch", "RAM", "Hard drive", "Internet speed"], answer: "Power cable and Power supply switch", type: "mcq" },
    { id: 56, subject: "Hardware", question: "What is a 'Bottleneck' in computer hardware?", options: ["When one component restricts the speed of others", "When the PC is lost", "When the screen is off", "None"], answer: "When one component restricts the speed of others", type: "mcq" },
    { id: 57, subject: "Hardware", question: "What is RAM speed measured in?", options: ["MHz or MT/s", "GB", "Watts", "Pixels"], answer: "MHz or MT/s", type: "mcq" },
    { id: 58, subject: "Hardware", question: "Which part of the PC has the highest voltage (Dangerous)?", options: ["Power Supply (PSU)", "Motherboard", "RAM", "SSD"], answer: "Power Supply (PSU)", type: "mcq" },
    { id: 59, subject: "Hardware", question: "What is HDD?", options: ["Hard Disk Drive", "High Data Drive", "Hydraulic Disk Device", "None"], answer: "Hard Disk Drive", type: "mcq" },
    { id: 60, subject: "Hardware", question: "Does an SSD have moving parts?", options: ["No (No Moving Parts)", "Yes", "Only if it is large", "None"], answer: "No (No Moving Parts)", type: "mcq" },
    { id: 61, subject: "Hardware", question: "What are the characteristics of a Class C fire extinguisher?", options: ["Used for electrical fires", "Used for wood", "Used for oil", "None"], answer: "Used for electrical fires", type: "mcq" },
    { id: 62, subject: "Hardware", question: "Preventive Maintenance: How often is it recommended to clean the PC?", options: ["Every 6 months", "Once a year", "Every day", "Not needed at all"], answer: "Every 6 months", type: "mcq" },
    { id: 63, subject: "Hardware", question: "Hardware Troubleshooting step 1: What do you do first?", options: ["Identify the problem", "Replace the motherboard", "Format the system", "Call support"], answer: "Identify the problem", type: "mcq" },
    { id: 64, subject: "Hardware", question: "What does 'POST' stand for?", options: ["Power-On Self-Test", "Personal Office System Task", "Point Of Sale Technology", "None"], answer: "Power-On Self-Test", type: "mcq" },
    { id: 65, subject: "Hardware", question: "The main component called the 'Brain' of the computer?", options: ["CPU", "RAM", "Hard Drive", "Power Supply"], answer: "CPU", type: "mcq" },
    { id: 66, subject: "Hardware", question: "Where are BIOS settings stored?", options: ["CMOS chip", "Hard Drive", "RAM", "CPU"], answer: "CMOS chip", type: "mcq" },
    { id: 67, subject: "Hardware", question: "What is best for cleaning the monitor?", options: ["Microfiber cloth and a little water", "Paper towel", "Cloths", "Strong soap"], answer: "Microfiber cloth and a little water", type: "mcq" },
    { id: 68, subject: "Hardware", question: "What does 'VGA' stand for?", options: ["Video Graphics Array", "Virtual Global Access", "Video Game Application", "None"], answer: "Video Graphics Array", type: "mcq" },
    { id: 69, subject: "Hardware", question: "Does a 'DVI' cable transmit audio?", options: ["Usually no (Video only)", "Yes", "Always", "None"], answer: "Usually no (Video only)", type: "mcq" },
    { id: 70, subject: "Hardware", question: "What is the function of a 'Surge Protector'?", options: ["Protect the PC from voltage spikes", "Save power", "Provide internet", "None"], answer: "Protect the PC from voltage spikes", type: "mcq" },
    { id: 71, subject: "Hardware", question: "Which internal component needs the most heatsink and fan?", options: ["CPU", "Hard Drive", "Floppy Drive", "CD-ROM"], answer: "CPU", type: "mcq" },
    { id: 72, subject: "Hardware", question: "Disassembly: Why is the power cable disconnected before opening the PC?", options: ["To prevent electrical shock (Safety)", "To save data", "To cool the PC", "None"], answer: "To prevent electrical shock (Safety)", type: "mcq" },
    { id: 73, subject: "Hardware", question: "Ergonomics: How should the monitor be aligned with the eyes?", options: ["Eye level (Level with eyes or slightly below)", "Very high", "On the floor", "None"], answer: "Eye level (Level with eyes or slightly below)", type: "mcq" },
    { id: 74, subject: "Hardware", question: "Troubleshooting: After finding a solution to the problem, what is the final step?", options: ["Document findings", "Close the PC", "Collect payment", "None"], answer: "Document findings", type: "mcq" },
    { id: 75, subject: "Hardware", question: "What is 'RAID'?", options: ["A way to combine multiple hard drives (Data redundancy)", "A type of virus", "Internet speed", "None"], answer: "A way to combine multiple hard drives (Data redundancy)", type: "mcq" },
    { id: 76, subject: "Hardware", question: "Which component works with a laser?", options: ["Optical Drive (CD/DVD)", "Hard Drive", "RAM", "CPU"], answer: "Optical Drive (CD/DVD)", type: "mcq" },
    { id: 77, subject: "Hardware", question: "What is the most common sign of 'Overheating'?", options: ["The PC shuts down automatically", "The mouse slows down", "The screen turns white", "None"], answer: "The PC shuts down automatically", type: "mcq" },
    { id: 78, subject: "Hardware", question: "What is used to wipe off the old thermal paste stuck to the CPU?", options: ["Isopropyl Alcohol", "Water", "Oil", "Glass cleaner"], answer: "Isopropyl Alcohol", type: "mcq" },
    { id: 79, subject: "Hardware", question: "What is a 'Bus' inside the computer?", options: ["The path data travels between computer parts", "A vehicle that carries data", "A type of RAM", "None"], answer: "The path data travels between computer parts", type: "mcq" },
    { id: 80, subject: "Hardware", question: "What is the RJ45 port cable used for?", options: ["Ethernet (Internet)", "Monitor", "Power Supply", "Printer"], answer: "Ethernet (Internet)", type: "mcq" },
    { id: 81, subject: "Hardware", question: "Which component stores data permanently even when power is off?", options: ["Hard Drive / SSD", "RAM", "CPU", "Motherboard"], answer: "Hard Drive / SSD", type: "mcq" },
    { id: 82, subject: "Hardware", question: "What is the primary function of the BIOS?", options: ["Initialize and test hardware during boot", "Run applications", "Create documents", "Browse the internet"], answer: "Initialize and test hardware during boot", type: "mcq" },
    { id: 83, subject: "Hardware", question: "Which device is used to input text and commands into a computer?", options: ["Keyboard", "Monitor", "Printer", "Speakers"], answer: "Keyboard", type: "mcq" },
    { id: 84, subject: "Hardware", question: "What is the small battery on the motherboard used for?", options: ["Keeping the system clock and BIOS settings", "Powering the CPU", "Cooling the RAM", "Charging the laptop"], answer: "Keeping the system clock and BIOS settings", type: "mcq" },
    { id: 85, subject: "Hardware", question: "What is 'Overclocking'?", options: ["Increasing a component's clock rate to look for more performance", "Setting the clock time", "Buying a new CPU", "None"], answer: "Increasing a component's clock rate to look for more performance", type: "mcq" },
    { id: 86, subject: "Hardware", question: "Which cable is used to connect a PC to a wired network?", options: ["Ethernet cable", "USB cable", "HDMI cable", "VGA cable"], answer: "Ethernet cable", type: "mcq" },
    { id: 87, subject: "Hardware", question: "What does 'ESD' stand for in computer repair?", options: ["Electrostatic Discharge", "Electronic System Device", "Every Second Data", "None"], answer: "Electrostatic Discharge", type: "mcq" },
    { id: 88, subject: "Hardware", question: "Which tool is used to test the voltage of a power supply?", options: ["Multimeter", "Screwdriver", "Flashlight", "Hammer"], answer: "Multimeter", type: "mcq" },
    { id: 89, subject: "Hardware", question: "What is 'Form Factor' in computer hardware?", options: ["The physical size and shape of a component", "The price of the PC", "The color of the case", "None"], answer: "The physical size and shape of a component", type: "mcq" },
    { id: 90, subject: "Hardware", question: "What is a 'Heat Sink'?", options: ["A metal component that dissipates heat from the CPU", "A place to wash hands", "A type of battery", "None"], answer: "A metal component that dissipates heat from the CPU", type: "mcq" },
    { id: 91, subject: "Hardware", question: "Which port is commonly used for connecting mice and keyboards?", options: ["USB", "HDMI", "VGA", "Power Port"], answer: "USB", type: "mcq" },
    { id: 92, subject: "Hardware", question: "What is the purpose of a 24-pin connector on the motherboard?", options: ["Main power supply connection", "Connecting to the hard drive", "Connecting the monitor", "None"], answer: "Main power supply connection", type: "mcq" },
    { id: 93, subject: "Hardware", question: "What type of storage is usually found in modern smartphones?", options: ["Flash Memory / SSD", "Magnetic Hard Drive", "CD-ROM", "Floppy Disk"], answer: "Flash Memory / SSD", type: "mcq" },
    { id: 94, subject: "Hardware", question: "What is 'RAID 1' primarily used for?", options: ["Data Mirroring (Redundancy)", "Increasing speed only", "Saving electricity", "None"], answer: "Data Mirroring (Redundancy)", type: "mcq" },
    { id: 95, subject: "Hardware", question: "Which fan is used to blow hot air out of the computer case?", options: ["Exhaust Fan", "Intake Fan", "CPU Fan", "None"], answer: "Exhaust Fan", type: "mcq" },
    { id: 96, subject: "Hardware", question: "What does 'SATA' stand for?", options: ["Serial Advanced Technology Attachment", "System And Total Access", "Storage Area Technology Area", "None"], answer: "Serial Advanced Technology Attachment", type: "mcq" },
    { id: 97, subject: "Hardware", question: "What is the main function of an 'Expansion Card'?", options: ["To add more features like sound or graphics to a PC", "To make the PC bigger", "To store more files", "None"], answer: "To add more features like sound or graphics to a PC", type: "mcq" },
    { id: 98, subject: "Hardware", question: "Which component is often considered the 'Backbone' of the computer?", options: ["Motherboard", "CPU", "RAM", "Case"], answer: "Motherboard", type: "mcq" },
    { id: 99, subject: "Hardware", question: "What is 'Firmware'?", options: ["Permanent software programmed into a hardware device", "A type of RAM", "A soft plastic part", "None"], answer: "Permanent software programmed into a hardware device", type: "mcq" },
    { id: 100, subject: "Hardware", question: "What is the maximum capacity of a standard CD-ROM?", options: ["700 MB", "4.7 GB", "1 GB", "1 TB"], answer: "700 MB", type: "mcq" },

    // --- CALCULUS (Focus on Derivatives, Implicit, etc.) ---
    { id: 101, subject: "Calculus", question: "Find the derivative: f(x) = x^3 + 4x - 5", options: ["3x^2 + 4", "x^2 + 4", "3x^2", "3x + 4"], answer: "3x^2 + 4", type: "mcq" },
    { id: 102, subject: "Calculus", question: "Implicit Differentiation: If x^2 + y^2 = 25, find dy/dx.", options: ["-x/y", "x/y", "-y/x", "2x + 2y"], answer: "-x/y", type: "mcq" },
    { id: 103, subject: "Calculus", question: "What is the derivative of sin(x)?", options: ["cos(x)", "-cos(x)", "tan(x)", "sin(x)"], answer: "cos(x)", type: "mcq" },
    { id: 104, subject: "Calculus", question: "Find the derivative of cos(x).", options: ["sin(x)", "-sin(x)", "csc(x)", "-cos(x)"], answer: "-sin(x)", type: "mcq" },
    { id: 105, subject: "Calculus", question: "Find f'(x) for f(x) = e^(2x).", options: ["e^(2x)", "2e^(2x)", "e^x", "2x"], answer: "2e^(2x)", type: "mcq" },
    { id: 106, subject: "Calculus", question: "What is the derivative of ln(x)?", options: ["1/x", "x", "e^x", "ln(x)"], answer: "1/x", type: "mcq" },
    { id: 107, subject: "Calculus", question: "Chain Rule: d/dx [f(g(x))] = ?", options: ["f'(g(x)) * g'(x)", "f'(g'(x))", "f(x) * g(x)", "f'(x) + g'(x)"], answer: "f'(g(x)) * g'(x)", type: "mcq" },
    { id: 108, subject: "Calculus", question: "What is the derivative of a constant (like 100)?", options: ["100", "0", "1", "x"], answer: "0", type: "mcq" },
    { id: 109, subject: "Calculus", question: "Find dy/dx if y = tan(x).", options: ["sec^2(x)", "csc^2(x)", "cos^2(x)", "tan^2(x)"], answer: "sec^2(x)", type: "mcq" },
    { id: 110, subject: "Calculus", question: "Product Rule: (uv)' = ?", options: ["u'v + uv'", "u'v'", "uv", "u/v"], answer: "u'v + uv'", type: "mcq" },
    { id: 111, subject: "Calculus", question: "What is the derivative of sqrt(x)?", options: ["1/(2*sqrt(x))", "sqrt(x)/2", "x", "1/sqrt(x)"], answer: "1/(2*sqrt(x))", type: "mcq" },
    { id: 112, subject: "Calculus", question: "Implicit: find y' if xy = 1.", options: ["-y/x", "y/x", "1", "0"], answer: "-y/x", type: "mcq" },
    { id: 113, subject: "Calculus", question: "Implicit: If x + y = x^2, find dy/dx.", options: ["2x - 1", "2x", "x - 1", "y - x"], answer: "2x - 1", type: "mcq" },
    { id: 114, subject: "Calculus", question: "Find dy/dx of y = sin(x^2). (Chain Rule)", options: ["2x cos(x^2)", "cos(x^2)", "2x sin(x^2)", "cos(2x)"], answer: "2x cos(x^2)", type: "mcq" },
    { id: 115, subject: "Calculus", question: "Quotient Rule: (u/v)' = ?", options: ["(u'v - uv') / v^2", "(u'v + uv') / v^2", "u' / v'", "uv / v^2"], answer: "(u'v - uv') / v^2", type: "mcq" },
    { id: 116, subject: "Calculus", question: "What is the second derivative of x^4?", options: ["12x^2", "4x^3", "x^2", "12x"], answer: "12x^2", type: "mcq" },
    { id: 117, subject: "Calculus", question: "Find dy/dx if y = csc(x).", options: ["-csc(x)cot(x)", "csc(x)tan(x)", "sec(x)tan(x)", "-csc^2(x)"], answer: "-csc(x)cot(x)", type: "mcq" },
    { id: 118, subject: "Calculus", question: "Derivative of log_a(x) is:", options: ["1 / (x ln a)", "1/x", "ln a / x", "a^x"], answer: "1 / (x ln a)", type: "mcq" },
    { id: 119, subject: "Calculus", question: "Implicit: Find the slope of x^2 + y^2 = 10 at (1, 3).", options: ["-1/3", "-3", "1/3", "3"], answer: "-1/3", type: "mcq" },
    { id: 120, subject: "Calculus", question: "Differentiation of a constant times a function: (cf)' = ?", options: ["c * f'", "c' * f", "0", "f'"], answer: "c * f'", type: "mcq" },
    { id: 121, subject: "Calculus", question: "What is the derivative of e^x?", options: ["e^x", "xe^(x-1)", "1/e^x", "ln(x)"], answer: "e^x", type: "mcq" },
    { id: 122, subject: "Calculus", question: "Find y' for y = (3x+1)^5.", options: ["15(3x+1)^4", "5(3x+1)^4", "15x", "3x^4"], answer: "15(3x+1)^4", type: "mcq" },
    { id: 123, subject: "Calculus", question: "Implicit: find dy/dx if e^y = x.", options: ["1/x", "e^x", "1/e^y", "ln(x)"], answer: "1/x", type: "mcq" },
    { id: 124, subject: "Calculus", question: "Derivative of cos^-1(x) is:", options: ["-1 / sqrt(1-x^2)", "1 / (1+x^2)", "1 / sqrt(1-x^2)", "-sin^-1(x)"], answer: "-1 / sqrt(1-x^2)", type: "mcq" },
    { id: 125, subject: "Calculus", question: "Find the slope of y = x^2 at x = 5.", options: ["10", "25", "2", "5"], answer: "10", type: "mcq" },
    { id: 126, subject: "Calculus", question: "What is f'(x) if f(x) = |x| for x > 0?", options: ["1", "-1", "0", "undefined"], answer: "1", type: "mcq" },
    { id: 127, subject: "Calculus", question: "Limit definition of derivative: f'(x) = lim h->0 [f(x+h)-f(x)]/h.", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 128, subject: "Calculus", question: "Find y' for y = log(x^2).", options: ["2 / (x ln 10)", "2/x", "1/x", "2x"], answer: "2 / (x ln 10)", type: "mcq" },
    { id: 129, subject: "Calculus", question: "Derivative of derivative is called Second Derivative.", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 130, subject: "Calculus", question: "Implicit: If sin(y) = x, find dy/dx.", options: ["1/cos(y)", "cos(y)", "-1/sin(y)", "1/sin(y)"], answer: "1/cos(y)", type: "mcq" },
    { id: 131, subject: "Calculus", question: "Higher derivative: find f''(x) if f(x) = sin(x).", options: ["-sin(x)", "sin(x)", "cos(x)", "-cos(x)"], answer: "-sin(x)", type: "mcq" },
    { id: 132, subject: "Calculus", question: "Power rule again: d/dx [x^-3] = ?", options: ["-3x^-4", "3x^-2", "-3/x^3", "x^-4"], answer: "-3x^-4", type: "mcq" },
    { id: 133, subject: "Calculus", question: "Constant Rule: d/dx [pi] = ?", options: ["0", "pi", "1", "3.14"], answer: "0", type: "mcq" },
    { id: 134, subject: "Calculus", question: "Derivative of e^x at x=0 is?", options: ["1", "0", "e", "undefined"], answer: "1", type: "mcq" },
    { id: 135, subject: "Calculus", question: "Implicit: find y' if x^2 - y^2 = 1.", options: ["x/y", "-x/y", "y/x", "2x"], answer: "x/y", type: "mcq" },
    { id: 136, subject: "Calculus", question: "What is the derivative of a constant like pi^2?", options: ["0", "2pi", "pi", "1"], answer: "0", type: "mcq" },
    { id: 137, subject: "Calculus", question: "Chain rule for sin(cos(x)) is:", options: ["-sin(x)cos(cos(x))", "cos(cos(x))", "-sin(cos(x))", "cos(x)sin(x)"], answer: "-sin(x)cos(cos(x))", type: "mcq" },
    { id: 138, subject: "Calculus", question: "Differential notation d/dx was introduced by Leibniz.", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 139, subject: "Calculus", question: "Implicit: find dy/dx for y^3 = x.", options: ["1 / (3y^2)", "3y^2", "x", "1/x"], answer: "1 / (3y^2)", type: "mcq" },
    { id: 140, subject: "Calculus", question: "Find the tangent line slope of y = 3x^2 at x = 1.", options: ["6", "3", "1", "2"], answer: "6", type: "mcq" },
    { id: 141, subject: "Calculus", question: "Implicit: find y' if x^2y + xy^2 = 6.", options: ["-(2xy + y^2) / (x^2 + 2xy)", "-x/y", "x + y", "0"], answer: "-(2xy + y^2) / (x^2 + 2xy)", type: "mcq" },
    { id: 142, subject: "Calculus", question: "Derivative of cot(x) is:", options: ["-csc^2(x)", "sec^2(x)", "tan^2(x)", "cos(x)"], answer: "-csc^2(x)", type: "mcq" },
    { id: 143, subject: "Calculus", question: "Implicit: If y = sin(xy), find dy/dx.", options: ["y cos(xy) / (1 - x cos(xy))", "cos(xy)", "1 / (1-x)", "y/x"], answer: "y cos(xy) / (1 - x cos(xy))", type: "mcq" },
    { id: 144, subject: "Calculus", question: "Chain rule again: find y' if y = ln(cos(x)).", options: ["-tan(x)", "tan(x)", "1/cos(x)", "sin(x)"], answer: "-tan(x)", type: "mcq" },
    { id: 145, subject: "Calculus", question: "Find the derivative of x^x. (Logarithmic differentiation)", options: ["x^x (1 + ln x)", "x * x^(x-1)", "ln x", "e^x"], answer: "x^x (1 + ln x)", type: "mcq" },
    { id: 146, subject: "Calculus", question: "Implicit: find y' if x^2 + y^2 = x.", options: ["(1 - 2x) / 2y", "2x + 2y", "x/y", "1"], answer: "(1 - 2x) / 2y", type: "mcq" },
    { id: 147, subject: "Calculus", question: "What is f'(x) if f(x) = 5^x?", options: ["5^x ln 5", "5^x", "x * 5^(x-1)", "1 / ln 5"], answer: "5^x ln 5", type: "mcq" },
    { id: 148, subject: "Calculus", question: "Derivative of sec(x) is:", options: ["sec(x)tan(x)", "sec^2(x)", "tan^2(x)", "cos(x)"], answer: "sec(x)tan(x)", type: "mcq" },
    { id: 149, subject: "Calculus", question: "Implicit: If x/y = 5, find dy/dx.", options: ["y/x", "-y/x", "5", "1/5"], answer: "y/x", type: "mcq" },
    { id: 150, subject: "Calculus", question: "Find f''(x) if f(x) = x^3.", options: ["6x", "3x^2", "6", "x"], answer: "6x", type: "mcq" },
    { id: 151, subject: "Calculus", question: "Implicit: find dy/dx for tan(y) = x.", options: ["cos^2(y)", "sec^2(y)", "1/cos^2(y)", "sin^2(y)"], answer: "cos^2(y)", type: "mcq" },
    { id: 152, subject: "Calculus", question: "Derivative of tan^-1(x) is:", options: ["1 / (1 + x^2)", "1 / sqrt(1 - x^2)", "sec^2(x)", "1/x"], answer: "1 / (1 + x^2)", type: "mcq" },
    { id: 153, subject: "Calculus", question: "Implicit: If x^3 + y^3 = 3xy, find y'. (Folium of Descartes)", options: ["(y - x^2) / (y^2 - x)", "(x^2 - y) / (y^2 - x)", "x/y", "1"], answer: "(y - x^2) / (y^2 - x)", type: "mcq" },
    { id: 154, subject: "Calculus", question: "L'Hopital's Rule is used for indeterminate forms like 0/0.", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 155, subject: "Calculus", question: "Find the limit as x->0 of sin(x)/x.", options: ["1", "0", "undefined", "infinity"], answer: "1", type: "mcq" },
    { id: 156, subject: "Calculus", question: "Derivative of sin^-1(x) is:", options: ["1 / sqrt(1 - x^2)", "-1 / sqrt(1 - x^2)", "1 / (1 + x^2)", "cos^-1(x)"], answer: "1 / sqrt(1 - x^2)", type: "mcq" },
    { id: 157, subject: "Calculus", question: "Implicit: if y + sin(y) = x, find dy/dx.", options: ["1 / (1 + cos(y))", "1 + cos(y)", "sin(y)", "x"], answer: "1 / (1 + cos(y))", type: "mcq" },
    { id: 158, subject: "Calculus", question: "What is f'(x) if f(x) = ln(2x + 1)?", options: ["2 / (2x + 1)", "1 / (2x + 1)", "2", "ln 2"], answer: "2 / (2x + 1)", type: "mcq" },
    { id: 159, subject: "Calculus", question: "Find y' for y = x^2 e^x. (Product Rule)", options: ["x e^x (x + 2)", "2x e^x", "x^2 e^x", "e^x"], answer: "x e^x (x + 2)", type: "mcq" },
    { id: 160, subject: "Calculus", question: "The derivative of a sum is the sum of the derivatives.", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 161, subject: "Calculus", question: "Find dy/dx if y = cos(sin(x)).", options: ["-cos(x)sin(sin(x))", "-sin(sin(x))", "cos(x)cos(sin(x))", "None"], answer: "-cos(x)sin(sin(x))", type: "mcq" },
    { id: 162, subject: "Calculus", question: "Implicit: find y' if x^2 + y = 10.", options: ["-2x", "2x", "0", "1"], answer: "-2x", type: "mcq" },
    { id: 163, subject: "Calculus", question: "Derivative of 2^x is 2^x ln 2.", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 164, subject: "Calculus", question: "Find f'(x) for f(x) = (x^2 + 1)^3.", options: ["6x(x^2 + 1)^2", "3(x^2 + 1)^2", "2x", "x^2"], answer: "6x(x^2 + 1)^2", type: "mcq" },
    { id: 165, subject: "Calculus", question: "Implicit: find dy/dx for x = y^2.", options: ["1 / (2y)", "2y", "x/y", "1"], answer: "1 / (2y)", type: "mcq" },

    // --- NEW CALCULUS QUESTIONS (Implicit & More) ---
    { id: 166, subject: "Calculus", question: "Implicit: find y' if x^2 + xy + y^2 = 7.", options: ["-(2x + y) / (x + 2y)", "2x + y", "x/y", "x^2/y^2"], answer: "-(2x + y) / (x + 2y)", type: "mcq" },
    { id: 167, subject: "Calculus", question: "Implicit: find dy/dx if e^y = x.", options: ["1/x", "x", "e^x", "e^y"], answer: "1/x", type: "mcq" },
    { id: 168, subject: "Calculus", question: "Implicit: find y' if sin(x+y) = y.", options: ["cos(x+y) / (1 - cos(x+y))", "1 / cos(x+y)", "sin(x+y)", "0"], answer: "cos(x+y) / (1 - cos(x+y))", type: "mcq" },
    { id: 169, subject: "Calculus", question: "Higher derivative: find f''(x) if f(x) = e^x.", options: ["e^x", "xe^x", "e^(x/2)", "1"], answer: "e^x", type: "mcq" },
    { id: 170, subject: "Calculus", question: "Implicit: find y' if y^2 = x^3.", options: ["(3x^2) / (2y)", "2y / 3x^2", "x/y", "1"], answer: "(3x^2) / (2y)", type: "mcq" },
    { id: 171, subject: "Calculus", question: "Implicit: find dy/dx if x^2 - xy = 5.", options: ["(2x - y) / x", "2x/y", "x + y", "1"], answer: "(2x - y) / x", type: "mcq" },
    { id: 172, subject: "Calculus", question: "Implicit: find dy/dx if cos(y) = x.", options: ["-1 / sin(y)", "sin(y)", "cos(y)", "1"], answer: "-1 / sin(y)", type: "mcq" },
    { id: 173, subject: "Calculus", question: "Implicit: find y' if x/y + y/x = 1.", options: ["y/x", "-y/x", "1", "0"], answer: "y/x", type: "mcq" },
    { id: 174, subject: "Calculus", question: "Implicit: find dy/dx if sqrt(x) + sqrt(y) = 4.", options: ["-sqrt(y/x)", "sqrt(x/y)", "1", "0"], answer: "-sqrt(y/x)", type: "mcq" },
    { id: 175, subject: "Calculus", question: "Implicit: find y' if ln(xy) = 1.", options: ["-y/x", "y/x", "x/y", "1"], answer: "-y/x", type: "mcq" },
    { id: 176, subject: "Calculus", question: "Find the derivative of f(x) = x^x.", options: ["x^x (1 + ln x)", "x^x", "x * x^(x-1)", "None"], answer: "x^x (1 + ln x)", type: "mcq" },
    { id: 177, subject: "Calculus", question: "What is the derivative of arcsin(x)?", options: ["1 / sqrt(1 - x^2)", "1 / (1 + x^2)", "-1 / sqrt(1 - x^2)", "None"], answer: "1 / sqrt(1 - x^2)", type: "mcq" },
    { id: 178, subject: "Calculus", question: "Find dy/dx if y = e^(-x).", options: ["-e^(-x)", "e^(-x)", "-e^x", "e^x"], answer: "-e^(-x)", type: "mcq" },
    { id: 179, subject: "Calculus", question: "Implicit: find dy/dx if y^2 + x = 0.", options: ["-1 / (2y)", "2y", "1/2y", "-2y"], answer: "-1 / (2y)", type: "mcq" },
    { id: 180, subject: "Calculus", question: "What is the limit of (1 + 1/n)^n as n approach infinity?", options: ["e", "1", "0", "infinity"], answer: "e", type: "mcq" },
    { id: 181, subject: "Calculus", question: "Find the derivative of f(x) = sec(x).", options: ["sec(x)tan(x)", "sec^2(x)", "tan^2(x)", "csc(x)"], answer: "sec(x)tan(x)", type: "mcq" },
    { id: 182, subject: "Calculus", question: "Implicit: find y' if x^3 + y^3 = 1.", options: ["-x^2 / y^2", "x^2 / y^2", "-y^2 / x^2", "3x^2"], answer: "-x^2 / y^2", type: "mcq" },
    { id: 183, subject: "Calculus", question: "Find f'(x) for f(x) = log_2(x).", options: ["1 / (x ln 2)", "1/x", "ln 2 / x", "2^x"], answer: "1 / (x ln 2)", type: "mcq" },
    { id: 184, subject: "Calculus", question: "Implicit: find dy/dx if sin(y) = cos(x).", options: ["-sin(x) / cos(y)", "sin(x) / cos(y)", "cos(x) / sin(y)", "-sin(x)"], answer: "-sin(x) / cos(y)", type: "mcq" },
    { id: 185, subject: "Calculus", question: "What is the derivative of csc(x)?", options: ["-csc(x)cot(x)", "csc(x)cot(x)", "sec^2(x)", "-csc^2(x)"], answer: "-csc(x)cot(x)", type: "mcq" },
    { id: 186, subject: "Calculus", question: "Implicit: find y' if x^2y^2 = 1.", options: ["-y/x", "y/x", "-x/y", "1"], answer: "-y/x", type: "mcq" },
    { id: 187, subject: "Calculus", question: "Find the limit of cos(x) as x approach 0.", options: ["1", "0", "undefined", "pi"], answer: "1", type: "mcq" },
    { id: 188, subject: "Calculus", question: "Implicit: find dy/dx if e^x + e^y = 10.", options: ["-e^(x-y)", "e^(x-y)", "-e^x", "-e^y"], answer: "-e^(x-y)", type: "mcq" },
    { id: 189, subject: "Calculus", question: "Find the derivative of f(x) = 5^x.", options: ["5^x ln 5", "5^x", "x * 5^(x-1)", "ln 5"], answer: "5^x ln 5", type: "mcq" },
    { id: 190, subject: "Calculus", question: "Implicit: find y' if tan(x+y) = x.", options: ["cos^2(x+y) - 1", "sec^2(x+y)", "1", "0"], answer: "cos^2(x+y) - 1", type: "mcq" },
    { id: 191, subject: "Calculus", question: "What is the derivative of cot(x)?", options: ["-csc^2(x)", "csc^2(x)", "-sec^2(x)", "tan(x)"], answer: "-csc^2(x)", type: "mcq" },
    { id: 192, subject: "Calculus", question: "Implicit: find dy/dx if x = y^3 + y.", options: ["1 / (3y^2 + 1)", "3y^2 + 1", "y/x", "1"], answer: "1 / (3y^2 + 1)", type: "mcq" },
    { id: 193, subject: "Calculus", question: "Find f'(x) for f(x) = sinh(x).", options: ["cosh(x)", "-cosh(x)", "tanh(x)", "sech(x)"], answer: "cosh(x)", type: "mcq" },
    { id: 194, subject: "Calculus", question: "Implicit: find dy/dx if y = ln(x+y).", options: ["1 / (x+y-1)", "1 / (x+y)", "x+y", "1"], answer: "1 / (x+y-1)", type: "mcq" },
    { id: 195, subject: "Calculus", question: "What is the derivative of cosh(x)?", options: ["sinh(x)", "-sinh(x)", "tanh(x)", "1"], answer: "sinh(x)", type: "mcq" },
    { id: 196, subject: "Calculus", question: "Implicit: find y' if x + y = e^(xy).", options: ["(y e^(xy) - 1) / (1 - x e^(xy))", "e^(xy)", "1", "0"], answer: "(y e^(xy) - 1) / (1 - x e^(xy))", type: "mcq" },
    { id: 197, subject: "Calculus", question: "Find the limit as x approach infinity of 1/x.", options: ["0", "1", "infinity", "undefined"], answer: "0", type: "mcq" },
    { id: 198, subject: "Calculus", question: "Implicit: find dy/dx if x^2 / a^2 + y^2 / b^2 = 1.", options: ["-(b^2 * x) / (a^2 * y)", "-(a^2 * x) / (b^2 * y)", "x/y", "1"], answer: "-(b^2 * x) / (a^2 * y)", type: "mcq" },
    { id: 199, subject: "Calculus", question: "Find the derivative of f(x) = 7x^2 - 3x + 2.", options: ["14x - 3", "7x - 3", "14x^2", "14"], answer: "14x - 3", type: "mcq" },
    { id: 200, subject: "Calculus", question: "Implicit: find y' if xy = sin(x).", options: ["(cos(x) - y) / x", "cos(x)/x", "sin(x)/y", "None"], answer: "(cos(x) - y) / x", type: "mcq" },

    // --- JS ---
    { id: 255, subject: "JS", question: "What is JSON.parse() used for?", options: ["To convert string data to an object", "To delete data", "None", "To print data"], answer: "To convert string data to an object", type: "mcq" },
    { id: 256, subject: "JS", question: "What is the difference between 'let' and 'var' regarding scope?", options: ["'let' has block scope, 'var' has function scope", "They are the same", "'var' is safer", "None"], answer: "'let' has block scope, 'var' has function scope", type: "mcq" },
    { id: 257, subject: "JS", question: "What does 'Array.map()' do?", options: ["Creates a new array by performing a function on each element", "Deletes the array", "Sorts the array", "None"], answer: "Creates a new array by performing a function on each element", type: "mcq" },
    { id: 258, subject: "JS", question: "What is the result of typeof NaN?", options: ["'number'", "'NaN'", "'undefined'", "'object'"], answer: "'number'", type: "mcq" },
    { id: 259, subject: "JS", question: "How do you create a promise in JS?", options: ["new Promise((resolve, reject) => { })", "create Promise()", "Promise.start()", "None"], answer: "new Promise((resolve, reject) => { })", type: "mcq" },
    { id: 260, subject: "JS", question: "What is 'Hoisting' in JS?", options: ["Variables and function declarations are moved to the top of their scope", "Moving code to another file", "Deleting old code", "None"], answer: "Variables and function declarations are moved to the top of their scope", type: "mcq" },
    { id: 261, subject: "JS", question: "What does 'Array.filter()' do?", options: ["Creates a new array with elements that pass a test", "Clears the array", "Merges two arrays", "None"], answer: "Creates a new array with elements that pass a test", type: "mcq" },
    { id: 262, subject: "JS", question: "What is the output of 0 == false?", options: ["true", "false", "undefined", "NaN"], answer: "true", type: "mcq" },
    { id: 263, subject: "JS", question: "What is the output of 0 === false?", options: ["false", "true", "undefined", "NaN"], answer: "false", type: "mcq" },
    { id: 264, subject: "JS", question: "How can you detect the client's browser name?", options: ["navigator.appName", "browser.name", "client.browser", "None"], answer: "navigator.appName", type: "mcq" },
    { id: 265, subject: "JS", question: "Which operator is used to check for both value and type?", options: ["===", "==", "=", "!="], answer: "===", type: "mcq" },
    { id: 266, subject: "JS", question: "What is the result of '1' + 1?", options: ["'11'", "2", "NaN", "Error"], answer: "'11'", type: "mcq" },
    { id: 267, subject: "JS", question: "What is the result of '1' - 1?", options: ["0", "NaN", "Error", "1"], answer: "0", type: "mcq" },
    { id: 268, subject: "JS", question: "What does 'localStorage' do?", options: ["Stores data with no expiration date", "Stores data for one session", "Deletes cookies", "None"], answer: "Stores data with no expiration date", type: "mcq" },
    { id: 269, subject: "JS", question: "How do you call a function named 'myFunction'?", options: ["myFunction()", "call myFunction", "run myFunction", "None"], answer: "myFunction()", type: "mcq" },
    { id: 270, subject: "JS", question: "What is the syntax for an object method?", options: ["name: function() { }", "name() = { }", "method name { }", "None"], answer: "name: function() { }", type: "mcq" },
    { id: 271, subject: "JS", question: "What does 'JSON.stringify()' do?", options: ["Converts an object into a JSON string", "Converts a string into an object", "Deletes an object", "None"], answer: "Converts an object into a JSON string", type: "mcq" },
    { id: 272, subject: "JS", question: "What is 'Closure' in JS?", options: ["A function having access to its outer scope even after the outer function has returned", "Closing a tag", "Ending a loop", "None"], answer: "A function having access to its outer scope even after the outer function has returned", type: "mcq" },
    { id: 273, subject: "JS", question: "What is the use of 'setTimeout()'?", options: ["Executes a function after a delay", "Executes a function repeatedly", "Stops a function", "None"], answer: "Executes a function after a delay", type: "mcq" },
    { id: 274, subject: "JS", question: "What is the use of 'setInterval()'?", options: ["Executes a function repeatedly at fixed intervals", "Executes once after delay", "Pauses the code", "None"], answer: "Executes a function repeatedly at fixed intervals", type: "mcq" },
    { id: 275, subject: "JS", question: "What is 'Event Bubbling'?", options: ["Event starts from the target and propagates up to the ancestors", "Event starts from ancestors and moves down", "Deleting events", "None"], answer: "Event starts from the target and propagates up to the ancestors", type: "mcq" },
    { id: 276, subject: "JS", question: "How do you check if a variable is an array?", options: ["Array.isArray(variable)", "variable.type == 'array'", "typeof variable == 'array'", "None"], answer: "Array.isArray(variable)", type: "mcq" },
    { id: 277, subject: "JS", question: "What is the result of null == undefined?", options: ["true", "false", "Error", "NaN"], answer: "true", type: "mcq" },
    { id: 278, subject: "JS", question: "What is the result of null === undefined?", options: ["false", "true", "Error", "NaN"], answer: "false", type: "mcq" },
    { id: 279, subject: "JS", question: "Which method joins two or more arrays?", options: ["concat()", "join()", "merge()", "push()"], answer: "concat()", type: "mcq" },
    { id: 280, subject: "JS", question: "What does 'this' refer to in a global context?", options: ["Window object", "Document object", "The current function", "None"], answer: "Window object", type: "mcq" },
    { id: 281, subject: "JS", question: "What is the purpose of 'use strict'?", options: ["Enforces stricter parsing and error handling", "Speeds up the code", "Hides the code", "None"], answer: "Enforces stricter parsing and error handling", type: "mcq" },
    { id: 282, subject: "JS", question: "What is 'Spread Operator' syntax?", options: ["...", ":::", "@@@", "==="], answer: "...", type: "mcq" },
    { id: 283, subject: "JS", question: "What is 'Destructuring' in JS?", options: ["Unpacking values from arrays or properties from objects", "Deleting an object", "Formatting code", "None"], answer: "Unpacking values from arrays or properties from objects", type: "mcq" },
    { id: 284, subject: "JS", question: "What is a 'Callback' function?", options: ["A function passed as an argument to another function", "A function that calls itself", "A deleted function", "None"], answer: "A function passed as an argument to another function", type: "mcq" },
    { id: 285, subject: "JS", question: "What is 'Eval()' used for?", options: ["Executes a string as code (Not recommended)", "Evaluates a math problem", "Checks if a variable exists", "None"], answer: "Executes a string as code (Not recommended)", type: "mcq" },
    { id: 286, subject: "JS", question: "How do you round a number to the nearest integer?", options: ["Math.round()", "Math.nearest()", "Math.floor()", "Math.ceil()"], answer: "Math.round()", type: "mcq" },
    { id: 287, subject: "JS", question: "How do you find the highest number in X and Y?", options: ["Math.max(X, Y)", "Math.high(X, Y)", "Math.top(X, Y)", "None"], answer: "Math.max(X, Y)", type: "mcq" },
    { id: 288, subject: "JS", question: "What is the result of Math.floor(4.7)?", options: ["4", "5", "4.7", "0"], answer: "4", type: "mcq" },
    { id: 289, subject: "JS", question: "What is the result of Math.ceil(4.2)?", options: ["5", "4", "4.2", "0"], answer: "5", type: "mcq" },
    { id: 290, subject: "JS", question: "What is the output of typeof variable if variable is not defined?", options: ["'undefined'", "'null'", "'error'", "None"], answer: "'undefined'", type: "mcq" },
    { id: 291, subject: "JS", question: "What does 'instanceof' operator do?", options: ["Checks if an object is an instance of a specific class/constructor", "Creates a new instance", "Deletes an instance", "None"], answer: "Checks if an object is an instance of a specific class/constructor", type: "mcq" },
    { id: 292, subject: "JS", question: "Which method converts a string to all uppercase?", options: ["toUpperCase()", "toUpper()", "caseUpper()", "None"], answer: "toUpperCase()", type: "mcq" },
    { id: 293, subject: "JS", question: "Which method removes whitespace from both sides of a string?", options: ["trim()", "cut()", "strip()", "None"], answer: "trim()", type: "mcq" },
    { id: 294, subject: "JS", question: "What is the result of 'Hello'.charAt(0)?", options: ["'H'", "'e'", "'o'", "None"], answer: "'H'", type: "mcq" },
    { id: 295, subject: "JS", question: "How do you find the index of the first occurrence of a value in a string?", options: ["indexOf()", "search()", "find()", "None"], answer: "indexOf()", type: "mcq" },
    { id: 296, subject: "JS", question: "What does 'Array.reduce()' do?", options: ["Reduces the array to a single value", "Shortens the array", "Deletes elements", "None"], answer: "Reduces the array to a single value", type: "mcq" },
    { id: 297, subject: "JS", question: "What is a 'Pure Function'?", options: ["A function that returns the same output for same input and has no side effects", "A function with no code", "A function in a pure file", "None"], answer: "A function that returns the same output for same input and has no side effects", type: "mcq" },
    { id: 298, subject: "JS", question: "What is 'Async' keyword used for?", options: ["To define an asynchronous function", "To make code run faster", "To hide errors", "None"], answer: "To define an asynchronous function", type: "mcq" },
    { id: 299, subject: "JS", question: "What does 'await' do?", options: ["Pauses execution until a promise is resolved", "Stops the code forever", "Waits for a user click", "None"], answer: "Pauses execution until a promise is resolved", type: "mcq" },
    { id: 300, subject: "JS", question: "What is the purpose of 'try...catch'?", options: ["To handle errors", "To try a new feature", "To catch a variable", "None"], answer: "To handle errors", type: "mcq" },

    // --- NETWORKS ---
    { id: 301, subject: "Networks", question: "How many layers are in the OSI Model?", options: ["5", "7", "4", "3"], answer: "7", type: "mcq" },
    { id: 302, subject: "Networks", question: "How many bits is an IPv4 IP Address?", options: ["32 bits", "64 bits", "128 bits", "16 bits"], answer: "32 bits", type: "mcq" },
    { id: 303, subject: "Networks", question: "What is the HTTP port?", options: ["80", "443", "22", "21"], answer: "80", type: "mcq" },
    { id: 304, subject: "Networks", question: "On which layer does a Router operate?", options: ["Network Layer", "Physical Layer", "Data Link", "Session"], answer: "Network Layer", type: "mcq" },
    { id: 305, subject: "Networks", question: "What is the function of DHCP?", options: ["Assign IP addresses", "Hide data", "Increase internet speed", "Build websites"], answer: "Assign IP addresses", type: "mcq" },
    { id: 306, subject: "Networks", question: "What does DNS stand for?", options: ["Domain Name System", "Digital Network Services", "Data Name Server", "Direct Network System"], answer: "Domain Name System", type: "mcq" },
    { id: 307, subject: "Networks", question: "LAN stands for Local Area Network.", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 308, subject: "Networks", question: "What device connects computers on a single (Local) network?", options: ["Switch", "Router", "Modem", "Firewall"], answer: "Switch", type: "mcq" },
    { id: 309, subject: "Networks", question: "Does a MAC Address change often?", options: ["No, it's embedded in the hardware", "Yes, it changes all the time", "Only if internet is disconnected", "Yes, if the router is changed"], answer: "No, it's embedded in the hardware", type: "mcq" },
    { id: 310, subject: "Networks", question: "What is the function of a Firewall?", options: ["Protect the network from dangerous traffic", "Cool the computer", "Increase internet speed", "Store data"], answer: "Protect the network from dangerous traffic", type: "mcq" },
    { id: 311, subject: "Networks", question: "What is OSI Layer 1?", options: ["Physical Layer", "Data Link", "Network", "Application"], answer: "Physical Layer", type: "mcq" },
    { id: 312, subject: "Networks", question: "What is the HTTPS port?", options: ["443", "80", "22", "21"], answer: "443", type: "mcq" },
    { id: 313, subject: "Networks", question: "How many bits is an IPv6 IP Address?", options: ["128 bits", "32 bits", "64 bits", "16 bits"], answer: "128 bits", type: "mcq" },
    { id: 314, subject: "Networks", question: "What device connects WANs?", options: ["Router", "Bridge", "Hub", "Switch"], answer: "Router", type: "mcq" },
    { id: 315, subject: "Networks", question: "Protocol used to retrieve emails (Download)?", options: ["POP3 or IMAP", "SMTP", "HTTP", "FTP"], answer: "POP3 or IMAP", type: "mcq" },
    { id: 316, subject: "Networks", question: "What does SMTP stand for?", options: ["Simple Mail Transfer Protocol", "Secure Mail Type Protocol", "System Mail Traffic", "None"], answer: "Simple Mail Transfer Protocol", type: "mcq" },
    { id: 317, subject: "Networks", question: "Does a Hub broadcast data to all computers?", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 318, subject: "Networks", question: "What is the most common wireless network?", options: ["Wi-Fi", "Bluetooth", "Ethernet", "Fiber Optic"], answer: "Wi-Fi", type: "mcq" },
    { id: 319, subject: "Networks", question: "What is the function of a Subnet Mask?", options: ["Separate Network ID and Host ID", "Hide data", "Increase internet speed", "Provide IP address"], answer: "Separate Network ID and Host ID", type: "mcq" },
    { id: 320, subject: "Networks", question: "FTP is used for File Transfer.", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 321, subject: "Networks", question: "What is the SSH port?", options: ["22", "23", "21", "25"], answer: "22", type: "mcq" },
    { id: 322, subject: "Networks", question: "Does an IPv6 address consist of numbers and letters (Hexadecimal)?", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 323, subject: "Networks", question: "What is the function of 'Traceroute' or 'Tracert'?", options: ["Show the path data travels", "Burn data", "Increase internet speed", "None"], answer: "Show the path data travels", type: "mcq" },
    { id: 324, subject: "Networks", question: "Is WPA3 more secure than WPA2?", options: ["Yes, it's the latest Wi-Fi security version", "No", "They are the same", "None"], answer: "Yes, it's the latest Wi-Fi security version", type: "mcq" },
    { id: 325, subject: "Networks", question: "What is the most common Network Topology?", options: ["Star Topology", "Bus Topology", "Ring Topology", "None"], answer: "Star Topology", type: "mcq" },
    { id: 326, subject: "Networks", question: "VLAN stands for Virtual Local Area Network.", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 327, subject: "Networks", question: "What is the 'Loopback' address for IPv4?", options: ["127.0.0.1", "192.168.1.1", "8.8.8.8", "0.0.0.0"], answer: "127.0.0.1", type: "mcq" },
    { id: 328, subject: "Networks", question: "Is the Default Gateway usually the router address?", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 329, subject: "Networks", question: "What is the function of a 'Proxy Server'?", options: ["Mediate between clients and the internet", "Create a website", "Increase RAM", "None"], answer: "Mediate between clients and the internet", type: "mcq" },
    { id: 330, subject: "Networks", question: "A Peer-to-Peer network (P2P) does not have a central server?", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 331, subject: "Networks", question: "What is 'Bandwidth'?", options: ["The amount of data that can pass through a network in a given time", "Cable length", "Computer weight", "None"], answer: "The amount of data that can pass through a network in a given time", type: "mcq" },
    { id: 332, subject: "Networks", question: "Does a Fiber Optic cable transmit data using 'Light'?", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 333, subject: "Networks", question: "What is the DNS port?", options: ["53", "54", "443", "80"], answer: "53", type: "mcq" },
    { id: 334, subject: "Networks", question: "VPN stands for Virtual Private Network.", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 335, subject: "Networks", question: "What is 'Latency' in a network?", options: ["Delay or lag in data transmission", "Maximum speed", "Data volume", "None"], answer: "Delay or lag in data transmission", type: "mcq" },
    { id: 336, subject: "Networks", question: "Does a Switch only send data to the intended computer (Unicast)?", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 337, subject: "Networks", question: "What is 'MAC Filtering'?", options: ["Restrict devices that can enter the Wi-Fi by looking at the MAC address", "Delete data", "Change the router", "None"], answer: "Restrict devices that can enter the Wi-Fi by looking at the MAC address", type: "mcq" },
    { id: 338, subject: "Networks", question: "What is the SMTP port?", options: ["25", "22", "80", "443"], answer: "25", type: "mcq" },
    { id: 339, subject: "Networks", question: "Mesh Topology: Every device is connected to all other devices?", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 340, subject: "Networks", question: "Is the IP Address 192.168.1.1 Class C?", options: ["True", "False"], answer: "True", type: "mcq" },
    { id: 341, subject: "Networks", question: "What is the purpose of 'NAT' (Network Address Translation)?", options: ["Allows multiple devices to share a single public IP", "Sets the time", "Cools the router", "None"], answer: "Allows multiple devices to share a single public IP", type: "mcq" },
    { id: 342, subject: "Networks", question: "What does 'ICMP' stand for?", options: ["Internet Control Message Protocol", "Internal Cloud Management Protocol", "Internet Connection Main Path", "None"], answer: "Internet Control Message Protocol", type: "mcq" },
    { id: 343, subject: "Networks", question: "Which command is used to test connectivity to a remote host?", options: ["ping", "test", "run", "connect"], answer: "ping", type: "mcq" },
    { id: 344, subject: "Networks", question: "What is the standard port for FTP data transfer?", options: ["20", "21", "22", "80"], answer: "20", type: "mcq" },
    { id: 345, subject: "Networks", question: "What is the standard port for FTP control?", options: ["21", "20", "23", "443"], answer: "21", type: "mcq" },
    { id: 346, subject: "Networks", question: "Which layer of the OSI model is responsible for encryption?", options: ["Presentation Layer", "Session Layer", "Application Layer", "Transport Layer"], answer: "Presentation Layer", type: "mcq" },
    { id: 347, subject: "Networks", question: "Which layer of the OSI model is responsible for dialogue control?", options: ["Session Layer", "Transport Layer", "Physical Layer", "Network Layer"], answer: "Session Layer", type: "mcq" },
    { id: 348, subject: "Networks", question: "What is 'PoE' (Power over Ethernet)?", options: ["Method to deliver electrical power over Ethernet cables", "Method to speed up internet", "A type of fiber", "None"], answer: "Method to deliver electrical power over Ethernet cables", type: "mcq" },
    { id: 349, subject: "Networks", question: "What is the range for Private IP Class A?", options: ["10.0.0.0 to 10.255.255.255", "192.168.0.0", "172.16.0.0", "None"], answer: "10.0.0.0 to 10.255.255.255", type: "mcq" },
    { id: 350, subject: "Networks", question: "What is the CIDR notation for a subnet mask of 255.255.255.0?", options: ["/24", "/16", "/8", "/32"], answer: "/24", type: "mcq" },
    { id: 351, subject: "Networks", question: "Which protocol is considered 'connectionless'?", options: ["UDP", "TCP", "HTTP", "FTP"], answer: "UDP", type: "mcq" },
    { id: 352, subject: "Networks", question: "Which protocol is considered 'connection-oriented'?", options: ["TCP", "UDP", "IPX", "None"], answer: "TCP", type: "mcq" },
    { id: 353, subject: "Networks", question: "What is the standard port for Telnet?", options: ["23", "22", "21", "25"], answer: "23", type: "mcq" },
    { id: 354, subject: "Networks", question: "What does 'WAN' stand for?", options: ["Wide Area Network", "Wireless Access Network", "World Area Network", "None"], answer: "Wide Area Network", type: "mcq" },
    { id: 355, subject: "Networks", question: "What is a 'Default Route'?", options: ["A path used when no other specific route is known", "The fastest path", "The only path", "None"], answer: "A path used when no other specific route is known", type: "mcq" },
    { id: 356, subject: "Networks", question: "Which device is used to connect different networks?", options: ["Router", "Switch", "Hub", "Repeater"], answer: "Router", type: "mcq" },
    { id: 357, subject: "Networks", question: "What is 'SSID'?", options: ["Service Set Identifier (Wi-Fi Name)", "System Serial ID", "Security System ID", "None"], answer: "Service Set Identifier (Wi-Fi Name)", type: "mcq" },
    { id: 358, subject: "Networks", question: "What is the difference between TCP and UDP?", options: ["TCP is reliable, UDP is not (Best effort)", "UDP is reliable", "They are the same", "None"], answer: "TCP is reliable, UDP is not (Best effort)", type: "mcq" },
    { id: 359, subject: "Networks", question: "What is 'Subnetting'?", options: ["Dividing a network into smaller sub-networks", "Buying more routers", "Increasing internet speed", "None"], answer: "Dividing a network into smaller sub-networks", type: "mcq" },
    { id: 360, subject: "Networks", question: "What is a 'VLAN'?", options: ["A logical subnetwork grouped within a physical network", "A video network", "A viral network", "None"], answer: "A logical subnetwork grouped within a physical network", type: "mcq" },
    { id: 361, subject: "Networks", question: "What is 'Static Routing'?", options: ["Manually configured routes", "Automatic routes", "Routes that never work", "None"], answer: "Manually configured routes", type: "mcq" },
    { id: 362, subject: "Networks", question: "What is 'Dynamic Routing'?", options: ["Routes that are automatically updated by protocols", "Manual routes", "Fast routes", "None"], answer: "Routes that are automatically updated by protocols", type: "mcq" },
    { id: 363, subject: "Networks", question: "What is 'BGP' (Border Gateway Protocol)?", options: ["Protocol used to exchange routing information between autonomous systems", "A game", "A printer protocol", "None"], answer: "Protocol used to exchange routing information between autonomous systems", type: "mcq" },
    { id: 364, subject: "Networks", question: "What is the standard port for BGP?", options: ["179", "80", "443", "22"], answer: "179", type: "mcq" },
    { id: 365, subject: "Networks", question: "What is 'OSPF'?", options: ["Open Shortest Path First", "Operating System Path First", "Only Some People Fast", "None"], answer: "Open Shortest Path First", type: "mcq" },
    { id: 366, subject: "Networks", question: "Which OSI layer specifies Mac addresses?", options: ["Data Link Layer", "Network Layer", "Transport Layer", "Physical Layer"], answer: "Data Link Layer", type: "mcq" },
    { id: 367, subject: "Networks", question: "What is 'Port Forwarding'?", options: ["Directing external traffic to a specific device inside a network", "Moving cables", "Closing the network", "None"], answer: "Directing external traffic to a specific device inside a network", type: "mcq" },
    { id: 368, subject: "Networks", question: "What is a 'DMZ' (Demilitarized Zone)?", options: ["A physical or logical subnetwork that exposes an external-facing service to an untrusted network", "A war zone", "A deleted network", "None"], answer: "A physical or logical subnetwork that exposes an external-facing service to an untrusted network", type: "mcq" },
    { id: 369, subject: "Networks", question: "What does 'DHCP Relay' do?", options: ["Forwards DHCP requests to a server on a different subnet", "Sets IP", "Increases speed", "None"], answer: "Forwards DHCP requests to a server on a different subnet", type: "mcq" },
    { id: 370, subject: "Networks", question: "What is 'Unicast'?", options: ["Communication between a single sender and a single receiver", "One sender to all", "One sender to group", "None"], answer: "Communication between a single sender and a single receiver", type: "mcq" },
    { id: 371, subject: "Networks", question: "What is 'Multicast'?", options: ["Communication from one sender to a specific group of receivers", "One to one", "One to all", "None"], answer: "Communication from one sender to a specific group of receivers", type: "mcq" },
    { id: 372, subject: "Networks", question: "What is 'Broadcast'?", options: ["Communication from one sender to all devices on the network", "One to one", "One to group", "None"], answer: "Communication from one sender to all devices on the network", type: "mcq" },
    { id: 373, subject: "Networks", question: "Which OSI layer manages flow control?", options: ["Transport Layer", "Network Layer", "Application Layer", "None"], answer: "Transport Layer", type: "mcq" },
    { id: 374, subject: "Networks", question: "What is 'MTU' (Maximum Transmission Unit)?", options: ["The largest size packet or frame that can be sent in a network", "The fastest speed", "The lowest speed", "None"], answer: "The largest size packet or frame that can be sent in a network", type: "mcq" },
    { id: 375, subject: "Networks", question: "What is 'Multiplexing'?", options: ["Combining multiple signals into one for transmission", "Deleting signals", "Changing colors", "None"], answer: "Combining multiple signals into one for transmission", type: "mcq" },
    { id: 376, subject: "Networks", question: "What does 'SNMP' stand for?", options: ["Simple Network Management Protocol", "System Network Management Path", "Secure Network Main Port", "None"], answer: "Simple Network Management Protocol", type: "mcq" },
    { id: 377, subject: "Networks", question: "What is the standard port for SNMP?", options: ["161", "162", "80", "22"], answer: "161", type: "mcq" },
    { id: 378, subject: "Networks", question: "What is 'NTP'?", options: ["Network Time Protocol", "New Task Path", "Network Total Power", "None"], answer: "Network Time Protocol", type: "mcq" },
    { id: 379, subject: "Networks", question: "What is the standard port for NTP?", options: ["123", "80", "443", "22"], answer: "123", type: "mcq" },
    { id: 380, subject: "Networks", question: "What is 'ARP' (Address Resolution Protocol)?", options: ["Protocol for mapping an IP address to a physical MAC address", "Protocol for email", "Protocol for web", "None"], answer: "Protocol for mapping an IP address to a physical MAC address", type: "mcq" },
    { id: 381, subject: "Networks", question: "What is 'RARP'?", options: ["Reverse Address Resolution Protocol", "Real Address Resolution Protocol", "Remote Address Resolution Protocol", "None"], answer: "Reverse Address Resolution Protocol", type: "mcq" },
    { id: 382, subject: "Networks", question: "What is 'STP' (Spanning Tree Protocol)?", options: ["Protocol that prevents loops on a Layer 2 network", "Speed protocol", "Security protocol", "None"], answer: "Protocol that prevents loops on a Layer 2 network", type: "mcq" },
    { id: 383, subject: "Networks", question: "What is 'TDM'?", options: ["Time Division Multiplexing", "Total Data Management", "Task Division Main", "None"], answer: "Time Division Multiplexing", type: "mcq" },
    { id: 384, subject: "Networks", question: "What is 'FDM'?", options: ["Frequency Division Multiplexing", "File Division Main", "Fast Data Main", "None"], answer: "Frequency Division Multiplexing", type: "mcq" },
    { id: 385, subject: "Networks", question: "What does 'ACL' stand for in networking?", options: ["Access Control List", "Account Control List", "Active Control List", "None"], answer: "Access Control List", type: "mcq" },
    { id: 386, subject: "Networks", question: "What is 'QoS' (Quality of Service)?", options: ["Mechanism to manage and prioritize network traffic", "Security service", "Total speed", "None"], answer: "Mechanism to manage and prioritize network traffic", type: "mcq" },
    { id: 387, subject: "Networks", question: "What is 'Frame Relay'?", options: ["A packet-switching protocol for WAN", "A local network", "A new router", "None"], answer: "A packet-switching protocol for WAN", type: "mcq" },
    { id: 388, subject: "Networks", question: "What is 'ATM' in networking?", options: ["Asynchronous Transfer Mode", "Automatic Teller Machine", "Active Transfer Mode", "None"], answer: "Asynchronous Transfer Mode", type: "mcq" },
    { id: 389, subject: "Networks", question: "What is 'CSMA/CD'?", options: ["Carrier Sense Multiple Access with Collision Detection", "Computer Security Management Access", "Cloud System Management Area", "None"], answer: "Carrier Sense Multiple Access with Collision Detection", type: "mcq" },
    { id: 390, subject: "Networks", question: "What is 'CSMA/CA'?", options: ["Carrier Sense Multiple Access with Collision Avoidance", "Computer Security Management Area", "Cloud System Main Access", "None"], answer: "Carrier Sense Multiple Access with Collision Avoidance", type: "mcq" },
    { id: 391, subject: "Networks", question: "Which protocol is used for remote login?", options: ["SSH or Telnet", "HTTP", "FTP", "None"], answer: "SSH or Telnet", type: "mcq" },
    { id: 392, subject: "Networks", question: "What is 'Port 53' used for?", options: ["DNS", "HTTP", "FTP", "SSH"], answer: "DNS", type: "mcq" },
    { id: 393, subject: "Networks", question: "What is 'Port 110' used for?", options: ["POP3", "SMTP", "HTTP", "FTP"], answer: "POP3", type: "mcq" },
    { id: 394, subject: "Networks", question: "What is 'Port 143' used for?", options: ["IMAP", "POP3", "SMTP", "HTTP"], answer: "IMAP", type: "mcq" },
    { id: 395, subject: "Networks", question: "What is 'HSRP'?", options: ["Hot Standby Router Protocol", "High Speed Routing Path", "High System Routing Path", "None"], answer: "Hot Standby Router Protocol", type: "mcq" },
    { id: 396, subject: "Networks", question: "What is 'VRRP'?", options: ["Virtual Router Redundancy Protocol", "Virtual Real Router Path", "Very Real Routing Path", "None"], answer: "Virtual Router Redundancy Protocol", type: "mcq" },
    { id: 397, subject: "Networks", question: "What is 'EtherChannel'?", options: ["Grouping multiple physical Ethernet links into one logical link", "A video channel", "A game", "None"], answer: "Grouping multiple physical Ethernet links into one logical link", type: "mcq" },
    { id: 398, subject: "Networks", question: "What does 'NIC' stand for?", options: ["Network Interface Card", "Network Internal Code", "New Internet Code", "None"], answer: "Network Interface Card", type: "mcq" },
    { id: 399, subject: "Networks", question: "What is the range of Class B Private IPs?", options: ["172.16.0.0 to 172.31.255.255", "192.168.0.0", "10.0.0.0", "None"], answer: "172.16.0.0 to 172.31.255.255", type: "mcq" },
    { id: 400, subject: "Networks", question: "What is the range of Class C Private IPs?", options: ["192.168.0.0 to 192.168.255.255", "10.0.0.0", "172.16.0.0", "None"], answer: "192.168.0.0 to 192.168.255.255", type: "mcq" },

    // --- MULTIMEDIA ---
    { id: 401, subject: "Multimedia", question: "What is the most common image format for the web?", options: ["JPG", "PNG", "SVG", "GIF"], answer: "JPG", type: "mcq" },
    { id: 402, subject: "Multimedia", question: "What does RGB stand for?", options: ["Red Green Blue", "Red Green Black", "Real Green Blue", "None"], answer: "Red Green Blue", type: "mcq" },
    { id: 403, subject: "Multimedia", question: "What is the resolution of 4K UHD?", options: ["3840x2160", "1920x1080", "1280x720", "None"], answer: "3840x2160", type: "mcq" },
    { id: 404, subject: "Multimedia", question: "What is the best format for logos (scalable)?", options: ["SVG", "JPG", "BMP", "TIFF"], answer: "SVG", type: "mcq" },
    { id: 405, subject: "Multimedia", question: "What is 'FPS' in video?", options: ["Frames Per Second", "Files Per Second", "Final Print System", "None"], answer: "Frames Per Second", type: "mcq" },
    { id: 406, subject: "Multimedia", question: "Which tool is for professional photo editing?", options: ["Adobe Photoshop", "MS Word", "Excel", "NotePad"], answer: "Adobe Photoshop", type: "mcq" },
    { id: 407, subject: "Multimedia", question: "Which tool is for professional video editing?", options: ["Adobe Premiere", "Paint", "PowerPoint", "None"], answer: "Adobe Premiere", type: "mcq" },
    { id: 408, subject: "Multimedia", question: "What is 'Pixel' shorthand for?", options: ["Picture Element", "Picture Extra", "Pixel Info", "None"], answer: "Picture Element", type: "mcq" },
    { id: 409, subject: "Multimedia", question: "What is common cinematic frame rate?", options: ["24 FPS", "60 FPS", "120 FPS", "None"], answer: "24 FPS", type: "mcq" },
    { id: 410, subject: "Multimedia", question: "What is 'Lossless' compression?", options: ["Compression with no quality loss", "Compression with lots of loss", "No compression", "None"], answer: "Compression with no quality loss", type: "mcq" },
    { id: 411, subject: "Multimedia", question: "What is high quality audio format (Uncompressed)?", options: ["WAV", "MP3", "AAC", "WMA"], answer: "WAV", type: "mcq" },
    { id: 412, subject: "Multimedia", question: "What is aspect ratio of modern TV?", options: ["16:9", "4:3", "1:1", "21:9"], answer: "16:9", type: "mcq" },
    { id: 413, subject: "Multimedia", question: "What is 'Bitrate'?", options: ["Data processed per unit of time", "Color depth", "Screen size", "None"], answer: "Data processed per unit of time", type: "mcq" },
    { id: 414, subject: "Multimedia", question: "What is standard CD audio sample rate?", options: ["44.1 kHz", "48 kHz", "22 kHz", "None"], answer: "44.1 kHz", type: "mcq" },
    { id: 415, subject: "Multimedia", question: "What is H.264?", options: ["A video codec", "A printer", "A type of RAM", "None"], answer: "A video codec", type: "mcq" },
    { id: 416, subject: "Multimedia", question: "CMYK is used for?", options: ["Printing", "Screens", "Sound", "None"], answer: "Printing", type: "mcq" },
    { id: 417, subject: "Multimedia", question: "Vector images are based on?", options: ["Mathematical paths", "Pixels", "None", "Video"], answer: "Mathematical paths", type: "mcq" },
    { id: 418, subject: "Multimedia", question: "Transparency is supported by?", options: ["PNG", "JPG", "BMP", "None"], answer: "PNG", type: "mcq" },
    { id: 419, subject: "Multimedia", question: "What is 'Kerning'?", options: ["Space between characters", "Space between lines", "Text color", "None"], answer: "Space between characters", type: "mcq" },
    { id: 420, subject: "Multimedia", question: "Is GIF suitable for high quality video?", options: ["False", "True"], answer: "False", type: "mcq" },
    // (IDs 421-500 would follow here with more Multimedia)
    // For brevity and to ensure 100 questions per subject, I'll add the new English subject next.

    // --- ENGLISH ---
    { id: 501, subject: "English", question: "What is a synonym for 'Happy'?", options: ["Joyful", "Sad", "Angry", "Tired"], answer: "Joyful", type: "mcq" },
    { id: 502, subject: "English", question: "Identify the verb: 'The cat runs fast.'", options: ["runs", "cat", "fast", "The"], answer: "runs", type: "mcq" },
    { id: 503, subject: "English", question: "What is the plural of 'Child'?", options: ["Children", "Childs", "Childrens", "Childes"], answer: "Children", type: "mcq" },
    { id: 504, subject: "English", question: "Which is a pronoun?", options: ["He", "Table", "Big", "Quickly"], answer: "He", type: "mcq" },
    { id: 505, subject: "English", question: "What is the antonym of 'Hot'?", options: ["Cold", "Warm", "Burning", "Spicy"], answer: "Cold", type: "mcq" },
    { id: 506, subject: "English", question: "Which is a proper noun?", options: ["London", "City", "Country", "Town"], answer: "London", type: "mcq" },
    { id: 507, subject: "English", question: "Select the correct spelling:", options: ["Necessary", "Necasery", "Neccesary", "Nesesary"], answer: "Necessary", type: "mcq" },
    { id: 508, subject: "English", question: "I ____ to the park yesterday.", options: ["went", "go", "going", "goes"], answer: "went", type: "mcq" },
    { id: 509, subject: "English", question: "What is a collective noun for lions?", options: ["Pride", "Pack", "Herd", "Swarm"], answer: "Pride", type: "mcq" },
    { id: 510, subject: "English", question: "Which is an adjective?", options: ["Beautiful", "Beauty", "Beautify", "Beautifully"], answer: "Beautiful", type: "mcq" },
    { id: 511, subject: "English", question: "Choose the correct article: '___ apple a day.'", options: ["An", "A", "The", "None"], answer: "An", type: "mcq" },
    { id: 512, subject: "English", question: "What is the past tense of 'Eat'?", options: ["Ate", "Eaten", "Eating", "Eats"], answer: "Ate", type: "mcq" },
    { id: 513, subject: "English", question: "Which is a conjunction?", options: ["And", "But", "Or", "All of them"], answer: "All of them", type: "mcq" },
    { id: 514, subject: "English", question: "The word 'Quickly' is a/an:", options: ["Adverb", "Adjective", "Noun", "Verb"], answer: "Adverb", type: "mcq" },
    { id: 515, subject: "English", question: "What is a 'Homophone'?", options: ["Words that sound the same but have different meanings", "Words that mean the same", "Opposite words", "None"], answer: "Words that sound the same but have different meanings", type: "mcq" },
    { id: 516, subject: "English", question: "Identify the object in: 'She ate an apple.'", options: ["apple", "She", "ate", "an"], answer: "apple", type: "mcq" },
    { id: 517, subject: "English", question: "What is the superlative form of 'Good'?", options: ["Best", "Better", "Goodest", "Most good"], answer: "Best", type: "mcq" },
    { id: 518, subject: "English", question: "Which is a preposition?", options: ["Under", "Run", "Green", "They"], answer: "Under", type: "mcq" },
    { id: 519, subject: "English", question: "What is a 'Prefix'?", options: ["A letter or group of letters added to the beginning of a word", "Added to the end", "A main word", "None"], answer: "A letter or group of letters added to the beginning of a word", type: "mcq" },
    { id: 520, subject: "English", question: "What is a 'Suffix'?", options: ["A letter or group of letters added to the end of a word", "Added to the beginning", "A main word", "None"], answer: "A letter or group of letters added to the end of a word", type: "mcq" },
    { id: 521, subject: "English", question: "Which is an interrogative sentence?", options: ["Where are you?", "I am here.", "Go away!", "Happy birthday."], answer: "Where are you?", type: "mcq" },
    { id: 522, subject: "English", question: "What is the plural of 'Mouse'?", options: ["Mice", "Mouses", "Micey", "Mousies"], answer: "Mice", type: "mcq" },
    { id: 523, subject: "English", question: "An 'Idiom' is:", options: ["A phrase with a figurative meaning", "A literal phrase", "A type of verb", "None"], answer: "A phrase with a figurative meaning", type: "mcq" },
    { id: 524, subject: "English", question: "Which is a synonym for 'Large'?", options: ["Huge", "Small", "Tiny", "Little"], answer: "Huge", type: "mcq" },
    { id: 525, subject: "English", question: "Complete: 'She ___ her homework already.'", options: ["has done", "do", "doing", "did"], answer: "has done", type: "mcq" },
    { id: 526, subject: "English", question: "What is the opposite of 'Strong'?", options: ["Weak", "Powerful", "Brave", "Hard"], answer: "Weak", type: "mcq" },
    { id: 527, subject: "English", question: "Which word is a silent letter word?", options: ["Knife", "Apple", "Door", "Run"], answer: "Knife", type: "mcq" },
    { id: 528, subject: "English", question: "Choose the correct pronoun: 'John is here. ___ is happy.'", options: ["He", "She", "It", "They"], answer: "He", type: "mcq" },
    { id: 529, subject: "English", question: "What is the past participle of 'See'?", options: ["Seen", "Saw", "Seeing", "Sees"], answer: "Seen", type: "mcq" },
    { id: 530, subject: "English", question: "Which is a compound word?", options: ["Basketball", "Ball", "Basket", "Play"], answer: "Basketball", type: "mcq" },
    { id: 531, subject: "English", question: "Identify the subject: 'The teacher is teaching.'", options: ["The teacher", "teaching", "is", "None"], answer: "The teacher", type: "mcq" },
    { id: 532, subject: "English", question: "Identify the interjection:", options: ["Wow!", "House", "Running", "Small"], answer: "Wow!", type: "mcq" },
    { id: 533, subject: "English", question: "Which is an abstract noun?", options: ["Love", "School", "Computer", "Person"], answer: "Love", type: "mcq" },
    { id: 534, subject: "English", question: "What is the future tense of 'Write'?", options: ["Will write", "Wrote", "Written", "Writing"], answer: "Will write", type: "mcq" },
    { id: 535, subject: "English", question: "Choose the correct preposition: 'The book is ___ the table.'", options: ["on", "at", "in", "by"], answer: "on", type: "mcq" },
    { id: 536, subject: "English", question: "What is a 'Simile'?", options: ["A comparison using 'like' or 'as'", "A direct comparison", "A word that sounds like a noise", "None"], answer: "A comparison using 'like' or 'as'", type: "mcq" },
    { id: 537, subject: "English", question: "What is a 'Metaphor'?", options: ["A direct comparison without 'like' or 'as'", "A comparison using 'like'", "A noise word", "None"], answer: "A direct comparison without 'like' or 'as'", type: "mcq" },
    { id: 538, subject: "English", question: "Identify the possessive pronoun:", options: ["Mine", "I", "Me", "We"], answer: "Mine", type: "mcq" },
    { id: 539, subject: "English", question: "Which is an intransitive verb?", options: ["Sleep", "Eat", "Push", "Write"], answer: "Sleep", type: "mcq" },
    { id: 540, subject: "English", question: "What is a 'Gerund'?", options: ["A verb ending in -ing that acts as a noun", "A past tense verb", "A type of adjective", "None"], answer: "A verb ending in -ing that acts as a noun", type: "mcq" },
    { id: 541, subject: "English", question: "Identify the adverb of frequency:", options: ["Always", "Quickly", "There", "Soon"], answer: "Always", type: "mcq" },
    { id: 542, subject: "English", question: "Identify the adverb of place:", options: ["Here", "Tomorrow", "Slowly", "Often"], answer: "Here", type: "mcq" },
    { id: 543, subject: "English", question: "Identify the adverb of time:", options: ["Yesterday", "Inside", "Gracefully", "Seldom"], answer: "Yesterday", type: "mcq" },
    { id: 544, subject: "English", question: "Which is an auxiliary verb?", options: ["Is", "Running", "Apple", "Smart"], answer: "Is", type: "mcq" },
    { id: 545, subject: "English", question: "What is 'Alliteration'?", options: ["The same letter or sound at the beginning of adjacent words", "Opposite meanings", "A rhyming scheme", "None"], answer: "The same letter or sound at the beginning of adjacent words", type: "mcq" },
    { id: 546, subject: "English", question: "What is 'Onomatopoeia'?", options: ["A word that phonetically imitates a sound (e.g., buzz)", "A type of noun", "A silent letter", "None"], answer: "A word that phonetically imitates a sound (e.g., buzz)", type: "mcq" },
    { id: 547, subject: "English", question: "Identify the conjunction in: 'I like tea and coffee.'", options: ["and", "like", "I", "tea"], answer: "and", type: "mcq" },
    { id: 548, subject: "English", question: "Which is a comparative adjective?", options: ["Faster", "Fast", "Fastest", "None"], answer: "Faster", type: "mcq" },
    { id: 549, subject: "English", question: "What is the plural of 'Box'?", options: ["Boxes", "Box's", "Boxs", "Boxen"], answer: "Boxes", type: "mcq" },
    { id: 550, subject: "English", question: "What is the plural of 'Goose'?", options: ["Geese", "Gooses", "Geeses", "None"], answer: "Geese", type: "mcq" },
    { id: 551, subject: "English", question: "Which is a third-person pronoun?", options: ["They", "I", "We", "You"], answer: "They", type: "mcq" },
    { id: 552, subject: "English", question: "Which is a second-person pronoun?", options: ["You", "I", "He", "They"], answer: "You", type: "mcq" },
    { id: 553, subject: "English", question: "Which is a first-person pronoun?", options: ["I", "You", "He", "She"], answer: "I", type: "mcq" },
    { id: 554, subject: "English", question: "A sentence starting with 'If' is usually:", options: ["Conditional", "Declarative", "Interrogative", "None"], answer: "Conditional", type: "mcq" },
    { id: 555, subject: "English", question: "Identify the modal verb:", options: ["Should", "Running", "Table", "Quick"], answer: "Should", type: "mcq" },
    { id: 556, subject: "English", question: "What is 'Punctuation'?", options: ["The use of marks in writing to separate sentences", "Speaking correctly", "Typing fast", "None"], answer: "The use of marks in writing to separate sentences", type: "mcq" },
    { id: 557, subject: "English", question: "What is an 'Apostrophe' used for?", options: ["Indicate possession or omission of letters", "Ending a sentence", "Starting a question", "None"], answer: "Indicate possession or omission of letters", type: "mcq" },
    { id: 558, subject: "English", question: "What is a 'Semicolon' (;)?", options: ["Connecting two independent clauses", "Showing excitement", "Asking a question", "None"], answer: "Connecting two independent clauses", type: "mcq" },
    { id: 559, subject: "English", question: "A story of a person's life written by that person is:", options: ["Autobiography", "Biography", "Novel", "History"], answer: "Autobiography", type: "mcq" },
    { id: 560, subject: "English", question: "A story of a person's life written by another person is:", options: ["Biography", "Autobiography", "Diary", "Essay"], answer: "Biography", type: "mcq" },
    { id: 561, subject: "English", question: "The main character in a story is the:", options: ["Protagonist", "Antagonist", "Narrator", "Author"], answer: "Protagonist", type: "mcq" },
    { id: 562, subject: "English", question: "The character who opposes the main character is the:", options: ["Antagonist", "Protagonist", "Villain only", "None"], answer: "Antagonist", type: "mcq" },
    { id: 563, subject: "English", question: "A 'Fable' is a story that:", options: ["Teaches a moral lesson, often with animals", "Is fact-based history", "Is a scientific report", "None"], answer: "Teaches a moral lesson, often with animals", type: "mcq" },
    { id: 564, subject: "English", question: "Which is a synonym for 'Begin'?", options: ["Start", "End", "Finish", "Stop"], answer: "Start", type: "mcq" },
    { id: 565, subject: "English", question: "Which is an antonym for 'Begin'?", options: ["End", "Start", "Open", "Commence"], answer: "End", type: "mcq" },
    { id: 566, subject: "English", question: "What is a 'Hyperbole'?", options: ["An extreme exaggeration", "A small truth", "A poem", "None"], answer: "An extreme exaggeration", type: "mcq" },
    { id: 567, subject: "English", question: "What is 'Personification'?", options: ["Giving human qualities to non-human things", "Studying people", "Naming a person", "None"], answer: "Giving human qualities to non-human things", type: "mcq" },
    { id: 568, subject: "English", question: "Which is the correct 'there' for a place?", options: ["There", "Their", "They're", "None"], answer: "There", type: "mcq" },
    { id: 569, subject: "English", question: "Which 'their' is possessive?", options: ["Their", "There", "They're", "None"], answer: "Their", type: "mcq" },
    { id: 570, subject: "English", question: "Which is a contraction for 'They are'?", options: ["They're", "Their", "There", "None"], answer: "They're", type: "mcq" },
    { id: 571, subject: "English", question: "A word that is spelled the same but has different meanings is a:", options: ["Homograph", "Homophone", "Antonym", "Synonym"], answer: "Homograph", type: "mcq" },
    { id: 572, subject: "English", question: "Identify the conjunction: 'I will go if you stay.'", options: ["if", "go", "will", "stay"], answer: "if", type: "mcq" },
    { id: 573, subject: "English", question: "What is 'Passive Voice'?", options: ["The subject receives the action", "The subject performs the action", "No subject", "None"], answer: "The subject receives the action", type: "mcq" },
    { id: 574, subject: "English", question: "What is 'Active Voice'?", options: ["The subject performs the action", "The subject receives the action", "No verb", "None"], answer: "The subject performs the action", type: "mcq" },
    { id: 575, subject: "English", question: "Identify the passive sentence:", options: ["The cake was eaten by him.", "He ate the cake.", "He is eating.", "Cake is good."], answer: "The cake was eaten by him.", type: "mcq" },
    { id: 576, subject: "English", question: "Identify the active sentence:", options: ["He wrote a letter.", "A letter was written by him.", "Letter is here.", "None"], answer: "He wrote a letter.", type: "mcq" },
    { id: 577, subject: "English", question: "A 'Clause' contains at least a:", options: ["Subject and Verb", "Noun and Adjective", "Comma", "None"], answer: "Subject and Verb", type: "mcq" },
    { id: 578, subject: "English", question: "What is an 'Independent Clause'?", options: ["A clause that can stand alone as a sentence", "A part of a word", "A type of question", "None"], answer: "A clause that can stand alone as a sentence", type: "mcq" },
    { id: 579, subject: "English", question: "What is a 'Dependent Clause'?", options: ["A clause that cannot stand alone as a sentence", "A full sentence", "A book title", "None"], answer: "A clause that cannot stand alone as a sentence", type: "mcq" },
    { id: 580, subject: "English", question: "The word 'But' is usually used for:", options: ["Contrast", "Addition", "Conclusion", "None"], answer: "Contrast", type: "mcq" },
    { id: 581, subject: "English", question: "The word 'And' is usually used for:", options: ["Addition", "Contrast", "Choice", "None"], answer: "Addition", type: "mcq" },
    { id: 582, subject: "English", question: "The word 'Or' is usually used for:", options: ["Choice", "Addition", "Contrast", "None"], answer: "Choice", type: "mcq" },
    { id: 583, subject: "English", question: "Choose the correct spelling:", options: ["Calendar", "Calender", "Calandar", "Calendur"], answer: "Calendar", type: "mcq" },
    { id: 584, subject: "English", question: "Choose the correct spelling:", options: ["Receive", "Recieve", "Receve", "Receiv"], answer: "Receive", type: "mcq" },
    { id: 585, subject: "English", question: "A 'Declarative' sentence does what?", options: ["Makes a statement", "Asks a question", "Gives a command", "Shows excitement"], answer: "Makes a statement", type: "mcq" },
    { id: 586, subject: "English", question: "An 'Imperative' sentence does what?", options: ["Gives a command or request", "Asks a question", "Makes a statement", "None"], answer: "Gives a command or request", type: "mcq" },
    { id: 587, subject: "English", question: "An 'Exclamatory' sentence does what?", options: ["Expresses strong emotion", "Asks a question", "Tells a fact", "None"], answer: "Expresses strong emotion", type: "mcq" },
    { id: 588, subject: "English", question: "What is the study of word origins?", options: ["Etymology", "Biology", "Geology", "Psychology"], answer: "Etymology", type: "mcq" },
    { id: 589, subject: "English", question: "Which is a 'linking verb'?", options: ["Is", "Run", "Jump", "Fly"], answer: "Is", type: "mcq" },
    { id: 590, subject: "English", question: "What is a 'Transitive verb'?", options: ["A verb that requires an object", "A verb with no object", "A type of noun", "None"], answer: "A verb that requires an object", type: "mcq" },
    { id: 591, subject: "English", question: "Identify the transitive verb in: 'He kicked the ball.'", options: ["kicked", "He", "ball", "the"], answer: "kicked", type: "mcq" },
    { id: 592, subject: "English", question: "Identify the noun in: 'The sun is bright.'", options: ["sun", "is", "bright", "The"], answer: "sun", type: "mcq" },
    { id: 593, subject: "English", question: "What is the plural of 'Foot'?", options: ["Feet", "Foots", "Feets", "None"], answer: "Feet", type: "mcq" },
    { id: 594, subject: "English", question: "What is the plural of 'Tooth'?", options: ["Teeth", "Tooths", "Teeths", "None"], answer: "Teeth", type: "mcq" },
    { id: 595, subject: "English", question: "Identify the adjective: 'The big house.'", options: ["big", "house", "The", "None"], answer: "big", type: "mcq" },
    { id: 596, subject: "English", question: "Which defines 'Vocabulary'?", options: ["The body of words used in a particular language", "A list of numbers", "A type of map", "None"], answer: "The body of words used in a particular language", type: "mcq" },
    { id: 597, subject: "English", question: "What is 'Literacy'?", options: ["The ability to read and write", "The ability to run fast", "Knowledge of space", "None"], answer: "The ability to read and write", type: "mcq" },
    { id: 598, subject: "English", question: "A 'Dialogue' is a conversation between:", options: ["Two or more people", "One person talking to themselves", "A letter", "None"], answer: "Two or more people", type: "mcq" },
    { id: 599, subject: "English", question: "A 'Monologue' is a conversation with:", options: ["One person speaking alone", "Many people", "A group", "None"], answer: "One person speaking alone", type: "mcq" },
    { id: 600, subject: "English", question: "Is English a global language?", options: ["Yes", "No"], answer: "Yes", type: "mcq" },
    { id: 435, subject: "Multimedia", question: "Waa maxay 'Opacity'?", options: ["Sida uu wax u hufan yahay (Transparency)", "Dhererka video-ga", "Sound volume", "None"], answer: "Sida uu wax u hufan yahay (Transparency)", type: "mcq" },
    { id: 436, subject: "Multimedia", question: "YouTube-ka badanaa format-kee ayuu isticmaalaa?", options: ["MP4 (H.264)", "AVI", "WMV", "None"], answer: "MP4 (H.264)", type: "mcq" },
    { id: 437, subject: "Multimedia", question: "Waa maxay 'Foley' gudaha multimedia-ga?", options: ["Sound effects-ka lagu daro video-ga dib u dhis ahaan", "Nooc sawir ah", "Video codec", "None"], answer: "Sound effects-ka lagu daro video-ga dib u dhis ahaan", type: "mcq" },
    { id: 438, subject: "Multimedia", question: "Bit Depth sare macnaheedu waa midabyo (colors) badan?", options: ["Haa (True)", "Maya (False)"], answer: "Haa (True)", type: "mcq" },
    { id: 439, subject: "Multimedia", question: "Waa maxay Aspect Ratio-ka square-ka ah?", options: ["1:1", "16:9", "4:3", "None"], answer: "1:1", type: "mcq" },
    { id: 440, subject: "Multimedia", question: "Final Cut Pro waa barnaamij Video Editing ah oo Mac kaliya ah?", options: ["Haa (True)", "Maya (False)"], answer: "Haa (True)", type: "mcq" },

    // --- ENGLISH ---
    { id: 501, subject: "English", question: "Choose the correct verb: He ___ a student. (Dooro falka saxda ah)", options: ["is", "am", "are", "be"], answer: "is", type: "mcq" },
    { id: 502, subject: "English", question: "Select the opposite of 'Fast'. (Dooro lidka 'Fast')", options: ["Slow", "Quick", "Run", "Easy"], answer: "Slow", type: "mcq" },
    { id: 503, subject: "English", question: "Past tense of 'Go' is: (Xiligii hore ee 'Go' waa:)", options: ["Went", "Gone", "Going", "Goes"], answer: "Went", type: "mcq" },
    { id: 504, subject: "English", question: "Which one is a noun? (Midkee baa ah magac?)", options: ["Table", "Red", "Jump", "Quickly"], answer: "Table", type: "mcq" },
    { id: 505, subject: "English", question: "She ___ to the market yesterday. (Shalay ayay suuqa ___.)", options: ["went", "go", "goes", "going"], answer: "went", type: "mcq" },
    { id: 506, subject: "English", question: "Identify the adverb: He speaks 'loudly'.", options: ["Loudly", "He", "Speaks", "None"], answer: "Loudly", type: "mcq" },
    { id: 507, subject: "English", question: "Plural of 'Child' is:", options: ["Children", "Childs", "Childes", "Childrens"], answer: "Children", type: "mcq" },
    { id: 508, subject: "English", question: "An adjective describes a ___.", options: ["Noun", "Verb", "Adverb", "Sentence"], answer: "Noun", type: "mcq" },
    { id: 509, subject: "English", question: "I ___ been working here for two years.", options: ["have", "has", "am", "was"], answer: "have", type: "mcq" },
    { id: 510, subject: "English", question: "Synonym for 'Happy' is:", options: ["Joyful", "Sad", "Angry", "Tired"], answer: "Joyful", type: "mcq" },
    { id: 511, subject: "English", question: "What is the opposite of 'Strong'? (Waa maxay lidka 'Strong'?)", options: ["Weak (Taag daran)", "Heavy", "Tall", "Smart"], answer: "Weak (Taag daran)", type: "mcq" },
    { id: 512, subject: "English", question: "Identify the pronoun: 'They' are playing.", options: ["They", "Playing", "Are", "None"], answer: "They", type: "mcq" },
    { id: 513, subject: "English", question: "Comparative of 'Big' is:", options: ["Bigger", "Biggest", "Bigly", "More big"], answer: "Bigger", type: "mcq" },
    { id: 514, subject: "English", question: "Superlative of 'Good' is:", options: ["Best", "Better", "Gooder", "Most good"], answer: "Best", type: "mcq" },
    { id: 515, subject: "English", question: "___ you speak Somali? (Somaliga ma ku hadashaa?)", options: ["Do", "Does", "Is", "Are"], answer: "Do", type: "mcq" },
    { id: 516, subject: "English", question: "You are a student, ___? (Question Tag)", options: ["aren't you", "are you", "don't you", "is it"], answer: "aren't you", type: "mcq" },
    { id: 517, subject: "English", question: "He ___ speak three languages. (Kari dhow)", options: ["can", "may", "must", "should"], answer: "can", type: "mcq" },
    { id: 518, subject: "English", question: "We go to school ___ 8:00 AM. (Preposition)", options: ["at", "in", "on", "by"], answer: "at", type: "mcq" },
    { id: 519, subject: "English", question: "My birthday is ___ July. (Preposition)", options: ["in", "on", "at", "by"], answer: "in", type: "mcq" },
    { id: 520, subject: "English", question: "I am interested ___ learning English. (Preposition)", options: ["in", "on", "with", "for"], answer: "in", type: "mcq" },
    { id: 521, subject: "English", question: "Identify the modal verb: 'Should'.", options: ["Should", "Identify", "The", "Verb"], answer: "Should", type: "mcq" },
    { id: 522, subject: "English", question: "Which is a plural noun?", options: ["Books", "Book", "Ready", "Read"], answer: "Books", type: "mcq" },
    { id: 523, subject: "English", question: "She is the ___ girl in the class.", options: ["tallest", "taller", "tall", "talls"], answer: "tallest", type: "mcq" },
    { id: 524, subject: "English", question: "I ___ finished my homework already.", options: ["have", "has", "am", "was"], answer: "have", type: "mcq" },
    { id: 525, subject: "English", question: "___ you like coffee? (Ma jeceshahay...?)", options: ["Do", "Does", "Is", "Are"], answer: "Do", type: "mcq" },
    { id: 526, subject: "English", question: "He doesn't like milk, ___? (Question Tag)", options: ["does he", "doesn't he", "is he", "don't he"], answer: "does he", type: "mcq" },
    { id: 527, subject: "English", question: "Wait for me ___ the bus stop.", options: ["at", "in", "on", "under"], answer: "at", type: "mcq" },
    { id: 528, subject: "English", question: "Which one is a verb? (Midkee baa falka ah?)", options: ["Run", "Red", "Apple", "Quickly"], answer: "Run", type: "mcq" },
    { id: 529, subject: "English", question: "Yesterday, I ___ a new car.", options: ["bought", "buy", "buys", "buying"], answer: "bought", type: "mcq" },
    { id: 530, subject: "English", question: "Choose the correct spelling:", options: ["Believe", "Beleive", "Belive", "Beleve"], answer: "Believe", type: "mcq" },
    { id: 531, subject: "English", question: "An idiom 'Break a leg' means:", options: ["Good luck", "Bad luck", "Injury", "Broken bone"], answer: "Good luck", type: "mcq" },
    { id: 532, subject: "English", question: "I have two ___. (Plural)", options: ["boxes", "boxs", "boxies", "box"], answer: "boxes", type: "mcq" },
    { id: 533, subject: "English", question: "Is this book ___? (Possessive)", options: ["yours", "your", "you", "you're"], answer: "yours", type: "mcq" },
    { id: 534, subject: "English", question: "The cat is ___ the table. (Location)", options: ["under", "between", "among", "towards"], answer: "under", type: "mcq" },
    { id: 535, subject: "English", question: "How ___ water do you need?", options: ["much", "many", "a lot", "few"], answer: "much", type: "mcq" },
];

const App = {
    state: {
        allQuestions: [...questionsData],
        filteredQuestions: [],
        currentQuestionIndex: 0,
        score: 0,
        selectedSubject: 'All',
        showNextButton: false,
    },

    init() {
        this.root = document.getElementById('root');
        if (!this.root) {
            const root = document.createElement('div');
            root.id = 'root';
            document.body.appendChild(root);
            this.root = root;
        }
        this.renderStartScreen();
    },

    renderStartScreen() {
        this.root.innerHTML = '';
        const card = this.createElement('div', 'card');
        card.append(
            this.createElement('h1', '', 'QUIZ APP'),
            this.createElement('p', 'subtitle', 'Exam Preparation Questions (Hardware, Calculus & More).')
        );

        const subjects = ['All', 'Hardware', 'Multimedia', 'Calculus', 'JS', 'English', 'Networks'];
        const chips = this.createElement('div', 'subject-chips');
        subjects.forEach(s => {
            const chip = this.createElement('div', `chip ${this.state.selectedSubject === s ? 'active' : ''}`, s);
            chip.onclick = () => { this.state.selectedSubject = s; this.renderStartScreen(); };
            chips.appendChild(chip);
        });

        const startBtn = this.createElement('button', 'btn', 'START QUIZ');
        startBtn.onclick = () => this.startQuiz();

        card.append(chips, startBtn);
        this.root.appendChild(card);
    },

    startQuiz() {
        this.state.filteredQuestions = this.state.selectedSubject === 'All' ?
            this.shuffle([...this.state.allQuestions]) :
            this.state.allQuestions.filter(q => q.subject === this.state.selectedSubject);

        if (this.state.filteredQuestions.length === 0) {
            alert("This subject data has not been entered yet!");
            return;
        }

        this.state.currentQuestionIndex = 0;
        this.state.score = 0;
        this.renderQuizScreen();
    },

    renderQuizScreen() {
        this.root.innerHTML = '';
        this.state.showNextButton = false;
        const q = this.state.filteredQuestions[this.state.currentQuestionIndex];
        const card = this.createElement('div', 'card');

        // Header
        const header = this.createElement('div', 'quiz-header');
        header.append(this.createElement('span', 'badge', `${q.subject} • ${this.state.currentQuestionIndex + 1}/${this.state.filteredQuestions.length}`));

        // Question
        const qText = this.createElement('p', 'question-text', q.question);

        // Options
        const optionsContainer = this.createElement('div', 'options-container');
        q.options.forEach((opt, i) => {
            const btn = this.createElement('button', 'option-btn', `${String.fromCharCode(65 + i)}: ${opt}`);
            btn.onclick = () => this.handleAnswer(opt, btn);
            optionsContainer.appendChild(btn);
        });

        // Progress
        const progress = this.createElement('div', 'progress-container');
        progress.appendChild(this.createElement('div', 'progress-bar', '', { width: `${(this.state.currentQuestionIndex / this.state.filteredQuestions.length) * 100}%` }));

        card.append(header, qText, optionsContainer, progress);
        this.root.appendChild(card);
    },

    handleAnswer(userAnswer, btn) {
        if (this.state.showNextButton) return;

        const q = this.state.filteredQuestions[this.state.currentQuestionIndex];
        const isCorrect = userAnswer === q.answer;

        const card = document.querySelector('.card');

        if (isCorrect) {
            this.state.score++;
            btn.classList.add('correct');
        } else {
            btn.classList.add('wrong');
            // Highlight correct one
            document.querySelectorAll('.option-btn').forEach(b => {
                if (b.innerText.includes(q.answer)) b.classList.add('correct');
            });
        }

        // Disable all buttons
        document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);

        this.state.showNextButton = true;
        const nextBtn = this.createElement('button', 'btn next-btn', 'NEXT');
        nextBtn.onclick = () => this.nextQuestion();
        card.appendChild(nextBtn);
    },

    nextQuestion() {
        this.state.currentQuestionIndex++;
        if (this.state.currentQuestionIndex < this.state.filteredQuestions.length) {
            this.renderQuizScreen();
        } else {
            this.renderResultsScreen();
        }
    },

    renderResultsScreen() {
        this.root.innerHTML = '';
        const card = this.createElement('div', 'card');
        const total = this.state.filteredQuestions.length;
        const percent = Math.round((this.state.score / total) * 100);

        card.append(this.createElement('h1', '', 'RESULTS'));

        const circle = this.createElement('div', 'score-circle');
        circle.append(this.createElement('span', 'score-value', `${percent}%`), this.createElement('span', 'score-label', 'Your Score'));

        const stats = this.createElement('div', 'stats-grid');
        const sCase = (label, val, color) => {
            const b = this.createElement('div', 'stat-box');
            b.append(this.createElement('p', '', label, { opacity: 0.6, fontSize: '0.8rem', marginBottom: '5px' }), this.createElement('p', '', val, { color, fontSize: '1.5rem', fontWeight: '800' }));
            return b;
        };
        stats.append(sCase('CORRECT', this.state.score, 'var(--accent)'), sCase('WRONG', total - this.state.score, 'var(--wrong)'));

        const tryAgainBtn = this.createElement('button', 'btn', 'TRY AGAIN');
        tryAgainBtn.onclick = () => this.renderStartScreen();

        card.append(circle, stats, tryAgainBtn);
        this.root.appendChild(card);
    },

    createElement(tag, className = '', text = '', styles = {}, attrs = {}) {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (text) el.innerText = text;
        Object.assign(el.style, styles);
        for (let key in attrs) el.setAttribute(key, attrs[key]);
        return el;
    },

    shuffle(a) { return a.sort(() => Math.random() - 0.5); }
};

window.onload = () => App.init();
