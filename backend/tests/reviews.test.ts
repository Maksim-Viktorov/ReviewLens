import { ReviewService } from '@src/services/reviews'; 
import { ReviewComment } from '@src/interfaces/reviews'; 
import { TextAnalyticsClient, AzureKeyCredential} from "@azure/ai-text-analytics"; 
import OpenAI from 'openai'; 

import { removeProduct } from "../src/db/utils/product";

jest.mock('@azure/ai-text-analytics');
const mockedTextAnalyticsClient = TextAnalyticsClient as jest.MockedClass<typeof TextAnalyticsClient>;
const mockedAzureKeyCredential = AzureKeyCredential as jest.MockedClass<typeof AzureKeyCredential>;

jest.mock('openai');
const mockedOpenAIClient = OpenAI as jest.MockedClass<typeof OpenAI>;

describe('testing getComments', () => {
    test('testing call with precision 16 5690 laptop', async () => {
        const productId = 'precision-16-5690-laptop';
        const size = 25;
        const pages = 3;
        const date = 0;

        removeProduct(productId);
        
        const comments = await ReviewService.getComments(size, pages, productId, date);

        expect(comments.length).toBe(100);
        expect(comments).toEqual([
          {
            text: 'Yes ,General. Making movies/videos \n' +
              'Salesman was extremely professional,  awsome to work with.',
            id: '0',
            language: 'en'
          },
          {
            text: 'Very Powerful Precision 5000 Series unit ,Used for Altium, Solidworks, minitab and other engineering applications. This unit is light weight with a great battery life and incredibly powerful. Employee is very happy with it. Fantastic job Dell!',
            id: '1',
            language: 'en'
          },
          {
            text: 'Mouse pad ,Hi \n' +
              "Primarily a good machine, my only complaint would be with the mouse pad, it is awful to work with. It is hyper sensitive, hoping there is a way to adjust it,  I often moves the cursor  when I don't intend to, this is extremely time consuming and frustrating.\n" +
              '\n' +
              'Thank You\n' +
              'Robert',
            id: '2',
            language: 'en'
          },
          {
            text: 'Great Product - would buy it again ,Love the speed of the Precision & how it works with the other Microsoft products',
            id: '3',
            language: 'en'
          },
          {
            text: "Fantastic laptop ,This laptop is a powerhouse! It's speedy, doesn't overheat, handles my copious number of open tabs, and the Copilot key really comes in handy.",
            id: '4',
            language: 'en'
          },
          {
            text: 'Excellent, powerful Linux laptop for software development ,I am a software engineer, and I wanted a powerful machine that could perform a variety of heavy, long-term workloads. I am not disappointed; this is one of the fastest computers I have ever used.\n' +
              '\n' +
              'I am also happy to report that the Linux version of this laptop is working perfectly well, including with external monitors and Bluetooth accessories.',
            id: '5',
            language: 'en'
          },
          {
            text: "Great product ,I've only had it for a few days - so far it's great, replacing a excellent DELL laptop that I had for 7 years",
            id: '6',
            language: 'en'
          },
          {
            text: "So far so good... ,This machine seem to perform well with all of the work load that I have thrown at it surprisingly and Dell's Drivers support is AMAZING!",
            id: '7',
            language: 'en'
          },
          {
            text: "Strong Workstation for Developers/IT Professionals ,I've tested this machine for a month, and it has never had an issue keeping up of the demands of an IT Professional. We're moving to leverage them for our Dev teams and support teams that code moving forward.",
            id: '8',
            language: 'en'
          },
          {
            text: 'A video editing boss ,This high end 16 inch 4k touch is a great size. It proves its capabilities with excellent sound and connectivity. I use a dell dock to expand its connectivity. The weight is welcome and reassures this laptop is built like a luxury car. Dell has its own drivers tuneup software which makes firmware and driver updates seamless. The keyboard is gentle and quiet. Videography encompasses both photography and graphic arts and this build handles anything i desire to accomplish.',
            id: '9',
            language: 'en'
          },
          {
            text: 'No 10-key ,The lesser model, Mobile Precision 3591, has a 10-key.  This one does not.',
            id: '10',
            language: 'en'
          },
          {
            text: 'I lot of power in a portable platform ,We chose this unit and configuration specifically to build, train and test ML models. The RTX5000 GPU performs better than expected with training, and having the i9 Ultra allows us to test user experience with pre-trained models. Having 16GB of VRAM on the RTX also allows us to use larger models that we would ordinarily distribute to desktop users.',
            id: '11',
            language: 'en'
          },
          {
            text: 'Precision 5690 ,The ligth weight, back lit keyboards, and charging via the WD19DCS docking station are great features.  I would recommend the addition of a numeric keypad and at least one addition USBC port.  An ethernet port would also be handy but not necessarily needed given wireless networking and networking via the WD19DCS docking station.',
            id: '12',
            language: 'en'
          },
          {
            text: `Great 15'6" Precision laptop ,Intel processsor is fast, responses well. Opens Adobes design & photo editing software with ease. Not too heavy to carry while traveling. Display is awesome to look at. Overall a great laptop!`,
            id: '13',
            language: 'en'
          },
          {
            text: "Very happy with the new Precision so far! ,It's still early, but the look and feel of it are great and the basic functionality of the keyboard, webcam and all that is quite nice. My only complaint is that it doesn't have a single USB-A port.",
            id: '14',
            language: 'en'
          },
          {
            text: 'This is a great Laptop ,I have been using this for a couple of weeks not and it has worked amazingly.  The laptop monitor is clear and crisp. It has been a pleasure to have.  The hardware configuration is perfect for my use case.',
            id: '15',
            language: 'en'
          },
          {
            text: 'Will not buy it again ,It is very bulky and heavy.  As expensive as this was (over $7K), it takes a long time to boot.  Mac is much, much faster and sleeker.  Also, the battery drains fast, even for a larger battery option.  \n' +
              '\n' +
              'Mistake',
            id: '16',
            language: 'en'
          },
          {
            text: "Phenomenal workstation. Light, quiet, and powerful. ,I'm loving my new 5690 workstation. It's lightweight for easy travel, quiet when I'm working on most tasks, and powerful enough that I can play the latest games on my workstation when I'm done for the day.",
            id: '17',
            language: 'en'
          },
          {
            text: 'After 30 years as a loyal customer, no more Dell purchases ,i have purchased at least 10 servers and 30 computer workstations from Dell over the last 30 years, but support has been lacking and the customer service is nil compared to earlier years.\n' +
              '\n' +
              'I am very disappointed in my last few communications with Dell.',
            id: '18',
            language: 'en'
          },
          {
            text: "Attractive build specs that didn't require customization ,Specs were adequate off-the-shelf without any customization although making an available extra 16GB of RAM would have made it perfect. Very fast. Will do well for most tasks not requiring heavy duty processing. Separate NVIDIA GPU board is a plus. Including a USB C to USB 3 adapter was a thoughtful touch. \n" +
              '\n' +
              'Great if needed in a hurry. Zero build time so I had it within three days. \n' +
              '\n' +
              "Don't throw out the box it comes in because vital info such as the MAC address needed to access a network and set up the machine is printed on the box. I didn't see it on the computer itself.",
            id: '19',
            language: 'en'
          },
          {
            text: 'Great product for Power Users ,Yes the product is a bit heavy and it might seem bulky, but this product has power for developing or even gaming...and the graphics are amazing. I wish the lid opened easier but most Power Users will be leaving lid open all the time anyway. :)',
            id: '20',
            language: 'en'
          },
          {
            text: 'Great Unit, Very Fast ,This is a great unit, well built and feels good on your lap. Great performance as well.',
            id: '21',
            language: 'en'
          },
          {
            text: 'Long-time Dell customer ,My new Dell laptop is now my only computer, replacing both my desktop and my old laptop. I am retired, so my use is personal communication, spreadsheets and genealogy. Responsiveness and speed are greatly appreciated.',
            id: '22',
            language: 'en'
          },
          {
            text: 'Workhorse with a very nice screen ,I really enjoyed working with this laptop. The sleek features and nice screen give off a very clean look. The 32gb of Ram made running known memory hungry programs easy. My main complaint is that even though the aluminum chassis is nice, it does make the laptop fairly heavy and weighed down any bags I used to bring with me.',
            id: '23',
            language: 'en'
          },
          {
            text: "Great high-powered PC ,This laptop offers an excellent tactile experience with its soft rubber-coated keyboard and hand rests, making it comfortable for extended use. The keys feel solid, providing a satisfying typing experience, and the processor is a powerhouse capable of handling any task, from intensive graphic design to multitasking. Overall, it's a fantastic choice for both professional and personal use, especially for anyone needing a graphics-heavy workhorse. Highly recommended!",
            id: '24',
            language: 'en'
          },
          {
            text: 'Very Powerful Precision 5000 Series unit ,Used for Altium, Solidworks, minitab and other engineering applications. This unit is light weight with a great battery life and incredibly powerful. Employee is very happy with it. Fantastic job Dell!',
            id: '25',
            language: 'en'
          },
          {
            text: 'Mouse pad ,Hi \n' +
              "Primarily a good machine, my only complaint would be with the mouse pad, it is awful to work with. It is hyper sensitive, hoping there is a way to adjust it,  I often moves the cursor  when I don't intend to, this is extremely time consuming and frustrating.\n" +
              '\n' +
              'Thank You\n' +
              'Robert',
            id: '26',
            language: 'en'
          },
          {
            text: 'Great Product - would buy it again ,Love the speed of the Precision & how it works with the other Microsoft products',
            id: '27',
            language: 'en'
          },
          {
            text: "Fantastic laptop ,This laptop is a powerhouse! It's speedy, doesn't overheat, handles my copious number of open tabs, and the Copilot key really comes in handy.",
            id: '28',
            language: 'en'
          },
          {
            text: 'Excellent, powerful Linux laptop for software development ,I am a software engineer, and I wanted a powerful machine that could perform a variety of heavy, long-term workloads. I am not disappointed; this is one of the fastest computers I have ever used.\n' +
              '\n' +
              'I am also happy to report that the Linux version of this laptop is working perfectly well, including with external monitors and Bluetooth accessories.',
            id: '29',
            language: 'en'
          },
          {
            text: "Great product ,I've only had it for a few days - so far it's great, replacing a excellent DELL laptop that I had for 7 years",
            id: '30',
            language: 'en'
          },
          {
            text: "So far so good... ,This machine seem to perform well with all of the work load that I have thrown at it surprisingly and Dell's Drivers support is AMAZING!",
            id: '31',
            language: 'en'
          },
          {
            text: "Strong Workstation for Developers/IT Professionals ,I've tested this machine for a month, and it has never had an issue keeping up of the demands of an IT Professional. We're moving to leverage them for our Dev teams and support teams that code moving forward.",
            id: '32',
            language: 'en'
          },
          {
            text: 'A video editing boss ,This high end 16 inch 4k touch is a great size. It proves its capabilities with excellent sound and connectivity. I use a dell dock to expand its connectivity. The weight is welcome and reassures this laptop is built like a luxury car. Dell has its own drivers tuneup software which makes firmware and driver updates seamless. The keyboard is gentle and quiet. Videography encompasses both photography and graphic arts and this build handles anything i desire to accomplish.',
            id: '33',
            language: 'en'
          },
          {
            text: 'No 10-key ,The lesser model, Mobile Precision 3591, has a 10-key.  This one does not.',
            id: '34',
            language: 'en'
          },
          {
            text: 'I lot of power in a portable platform ,We chose this unit and configuration specifically to build, train and test ML models. The RTX5000 GPU performs better than expected with training, and having the i9 Ultra allows us to test user experience with pre-trained models. Having 16GB of VRAM on the RTX also allows us to use larger models that we would ordinarily distribute to desktop users.',
            id: '35',
            language: 'en'
          },
          {
            text: 'Precision 5690 ,The ligth weight, back lit keyboards, and charging via the WD19DCS docking station are great features.  I would recommend the addition of a numeric keypad and at least one addition USBC port.  An ethernet port would also be handy but not necessarily needed given wireless networking and networking via the WD19DCS docking station.',
            id: '36',
            language: 'en'
          },
          {
            text: `Great 15'6" Precision laptop ,Intel processsor is fast, responses well. Opens Adobes design & photo editing software with ease. Not too heavy to carry while traveling. Display is awesome to look at. Overall a great laptop!`,
            id: '37',
            language: 'en'
          },
          {
            text: "Very happy with the new Precision so far! ,It's still early, but the look and feel of it are great and the basic functionality of the keyboard, webcam and all that is quite nice. My only complaint is that it doesn't have a single USB-A port.",
            id: '38',
            language: 'en'
          },
          {
            text: 'This is a great Laptop ,I have been using this for a couple of weeks not and it has worked amazingly.  The laptop monitor is clear and crisp. It has been a pleasure to have.  The hardware configuration is perfect for my use case.',
            id: '39',
            language: 'en'
          },
          {
            text: 'Will not buy it again ,It is very bulky and heavy.  As expensive as this was (over $7K), it takes a long time to boot.  Mac is much, much faster and sleeker.  Also, the battery drains fast, even for a larger battery option.  \n' +
              '\n' +
              'Mistake',
            id: '40',
            language: 'en'
          },
          {
            text: "Phenomenal workstation. Light, quiet, and powerful. ,I'm loving my new 5690 workstation. It's lightweight for easy travel, quiet when I'm working on most tasks, and powerful enough that I can play the latest games on my workstation when I'm done for the day.",
            id: '41',
            language: 'en'
          },
          {
            text: 'After 30 years as a loyal customer, no more Dell purchases ,i have purchased at least 10 servers and 30 computer workstations from Dell over the last 30 years, but support has been lacking and the customer service is nil compared to earlier years.\n' +
              '\n' +
              'I am very disappointed in my last few communications with Dell.',
            id: '42',
            language: 'en'
          },
          {
            text: "Attractive build specs that didn't require customization ,Specs were adequate off-the-shelf without any customization although making an available extra 16GB of RAM would have made it perfect. Very fast. Will do well for most tasks not requiring heavy duty processing. Separate NVIDIA GPU board is a plus. Including a USB C to USB 3 adapter was a thoughtful touch. \n" +
              '\n' +
              'Great if needed in a hurry. Zero build time so I had it within three days. \n' +
              '\n' +
              "Don't throw out the box it comes in because vital info such as the MAC address needed to access a network and set up the machine is printed on the box. I didn't see it on the computer itself.",
            id: '43',
            language: 'en'
          },
          {
            text: 'Great product for Power Users ,Yes the product is a bit heavy and it might seem bulky, but this product has power for developing or even gaming...and the graphics are amazing. I wish the lid opened easier but most Power Users will be leaving lid open all the time anyway. :)',
            id: '44',
            language: 'en'
          },
          {
            text: 'Great Unit, Very Fast ,This is a great unit, well built and feels good on your lap. Great performance as well.',
            id: '45',
            language: 'en'
          },
          {
            text: 'Long-time Dell customer ,My new Dell laptop is now my only computer, replacing both my desktop and my old laptop. I am retired, so my use is personal communication, spreadsheets and genealogy. Responsiveness and speed are greatly appreciated.',
            id: '46',
            language: 'en'
          },
          {
            text: 'Workhorse with a very nice screen ,I really enjoyed working with this laptop. The sleek features and nice screen give off a very clean look. The 32gb of Ram made running known memory hungry programs easy. My main complaint is that even though the aluminum chassis is nice, it does make the laptop fairly heavy and weighed down any bags I used to bring with me.',
            id: '47',
            language: 'en'
          },
          {
            text: "Great high-powered PC ,This laptop offers an excellent tactile experience with its soft rubber-coated keyboard and hand rests, making it comfortable for extended use. The keys feel solid, providing a satisfying typing experience, and the processor is a powerhouse capable of handling any task, from intensive graphic design to multitasking. Overall, it's a fantastic choice for both professional and personal use, especially for anyone needing a graphics-heavy workhorse. Highly recommended!",
            id: '48',
            language: 'en'
          },
          {
            text: 'Why did they raise the price so much? ,Dell keeps jacking up their prices and making the laptops worse and worse.  Bluetooth issues, heat issues, static freeze ups and more.  2025 will definitely be the year we try and find something else to make up our fleet of laptops.',
            id: '49',
            language: 'en'
          },
          {
            text: 'Mouse pad ,Hi \n' +
              "Primarily a good machine, my only complaint would be with the mouse pad, it is awful to work with. It is hyper sensitive, hoping there is a way to adjust it,  I often moves the cursor  when I don't intend to, this is extremely time consuming and frustrating.\n" +
              '\n' +
              'Thank You\n' +
              'Robert',
            id: '50',
            language: 'en'
          },
          {
            text: 'Great Product - would buy it again ,Love the speed of the Precision & how it works with the other Microsoft products',
            id: '51',
            language: 'en'
          },
          {
            text: "Fantastic laptop ,This laptop is a powerhouse! It's speedy, doesn't overheat, handles my copious number of open tabs, and the Copilot key really comes in handy.",
            id: '52',
            language: 'en'
          },
          {
            text: 'Excellent, powerful Linux laptop for software development ,I am a software engineer, and I wanted a powerful machine that could perform a variety of heavy, long-term workloads. I am not disappointed; this is one of the fastest computers I have ever used.\n' +
              '\n' +
              'I am also happy to report that the Linux version of this laptop is working perfectly well, including with external monitors and Bluetooth accessories.',
            id: '53',
            language: 'en'
          },
          {
            text: "Great product ,I've only had it for a few days - so far it's great, replacing a excellent DELL laptop that I had for 7 years",
            id: '54',
            language: 'en'
          },
          {
            text: "So far so good... ,This machine seem to perform well with all of the work load that I have thrown at it surprisingly and Dell's Drivers support is AMAZING!",
            id: '55',
            language: 'en'
          },
          {
            text: "Strong Workstation for Developers/IT Professionals ,I've tested this machine for a month, and it has never had an issue keeping up of the demands of an IT Professional. We're moving to leverage them for our Dev teams and support teams that code moving forward.",
            id: '56',
            language: 'en'
          },
          {
            text: 'A video editing boss ,This high end 16 inch 4k touch is a great size. It proves its capabilities with excellent sound and connectivity. I use a dell dock to expand its connectivity. The weight is welcome and reassures this laptop is built like a luxury car. Dell has its own drivers tuneup software which makes firmware and driver updates seamless. The keyboard is gentle and quiet. Videography encompasses both photography and graphic arts and this build handles anything i desire to accomplish.',
            id: '57',
            language: 'en'
          },
          {
            text: 'No 10-key ,The lesser model, Mobile Precision 3591, has a 10-key.  This one does not.',
            id: '58',
            language: 'en'
          },
          {
            text: 'I lot of power in a portable platform ,We chose this unit and configuration specifically to build, train and test ML models. The RTX5000 GPU performs better than expected with training, and having the i9 Ultra allows us to test user experience with pre-trained models. Having 16GB of VRAM on the RTX also allows us to use larger models that we would ordinarily distribute to desktop users.',
            id: '59',
            language: 'en'
          },
          {
            text: 'Precision 5690 ,The ligth weight, back lit keyboards, and charging via the WD19DCS docking station are great features.  I would recommend the addition of a numeric keypad and at least one addition USBC port.  An ethernet port would also be handy but not necessarily needed given wireless networking and networking via the WD19DCS docking station.',
            id: '60',
            language: 'en'
          },
          {
            text: `Great 15'6" Precision laptop ,Intel processsor is fast, responses well. Opens Adobes design & photo editing software with ease. Not too heavy to carry while traveling. Display is awesome to look at. Overall a great laptop!`,
            id: '61',
            language: 'en'
          },
          {
            text: "Very happy with the new Precision so far! ,It's still early, but the look and feel of it are great and the basic functionality of the keyboard, webcam and all that is quite nice. My only complaint is that it doesn't have a single USB-A port.",
            id: '62',
            language: 'en'
          },
          {
            text: 'This is a great Laptop ,I have been using this for a couple of weeks not and it has worked amazingly.  The laptop monitor is clear and crisp. It has been a pleasure to have.  The hardware configuration is perfect for my use case.',
            id: '63',
            language: 'en'
          },
          {
            text: 'Will not buy it again ,It is very bulky and heavy.  As expensive as this was (over $7K), it takes a long time to boot.  Mac is much, much faster and sleeker.  Also, the battery drains fast, even for a larger battery option.  \n' +
              '\n' +
              'Mistake',
            id: '64',
            language: 'en'
          },
          {
            text: "Phenomenal workstation. Light, quiet, and powerful. ,I'm loving my new 5690 workstation. It's lightweight for easy travel, quiet when I'm working on most tasks, and powerful enough that I can play the latest games on my workstation when I'm done for the day.",
            id: '65',
            language: 'en'
          },
          {
            text: 'After 30 years as a loyal customer, no more Dell purchases ,i have purchased at least 10 servers and 30 computer workstations from Dell over the last 30 years, but support has been lacking and the customer service is nil compared to earlier years.\n' +
              '\n' +
              'I am very disappointed in my last few communications with Dell.',
            id: '66',
            language: 'en'
          },
          {
            text: "Attractive build specs that didn't require customization ,Specs were adequate off-the-shelf without any customization although making an available extra 16GB of RAM would have made it perfect. Very fast. Will do well for most tasks not requiring heavy duty processing. Separate NVIDIA GPU board is a plus. Including a USB C to USB 3 adapter was a thoughtful touch. \n" +
              '\n' +
              'Great if needed in a hurry. Zero build time so I had it within three days. \n' +
              '\n' +
              "Don't throw out the box it comes in because vital info such as the MAC address needed to access a network and set up the machine is printed on the box. I didn't see it on the computer itself.",
            id: '67',
            language: 'en'
          },
          {
            text: 'Great product for Power Users ,Yes the product is a bit heavy and it might seem bulky, but this product has power for developing or even gaming...and the graphics are amazing. I wish the lid opened easier but most Power Users will be leaving lid open all the time anyway. :)',
            id: '68',
            language: 'en'
          },
          {
            text: 'Great Unit, Very Fast ,This is a great unit, well built and feels good on your lap. Great performance as well.',
            id: '69',
            language: 'en'
          },
          {
            text: 'Long-time Dell customer ,My new Dell laptop is now my only computer, replacing both my desktop and my old laptop. I am retired, so my use is personal communication, spreadsheets and genealogy. Responsiveness and speed are greatly appreciated.',
            id: '70',
            language: 'en'
          },
          {
            text: 'Workhorse with a very nice screen ,I really enjoyed working with this laptop. The sleek features and nice screen give off a very clean look. The 32gb of Ram made running known memory hungry programs easy. My main complaint is that even though the aluminum chassis is nice, it does make the laptop fairly heavy and weighed down any bags I used to bring with me.',
            id: '71',
            language: 'en'
          },
          {
            text: "Great high-powered PC ,This laptop offers an excellent tactile experience with its soft rubber-coated keyboard and hand rests, making it comfortable for extended use. The keys feel solid, providing a satisfying typing experience, and the processor is a powerhouse capable of handling any task, from intensive graphic design to multitasking. Overall, it's a fantastic choice for both professional and personal use, especially for anyone needing a graphics-heavy workhorse. Highly recommended!",
            id: '72',
            language: 'en'
          },
          {
            text: 'Why did they raise the price so much? ,Dell keeps jacking up their prices and making the laptops worse and worse.  Bluetooth issues, heat issues, static freeze ups and more.  2025 will definitely be the year we try and find something else to make up our fleet of laptops.',
            id: '73',
            language: 'en'
          },
          {
            text: "Great Laptop - Sometimes Loud Fans ,The Dell Precision 5690 Workstation - AI Ready (with Intel Core Ultra i7, 4090 GPU, and 32GB RAM) is a powerhouse for AI tasks.  It handles complex algorithms with incredible speed and smoothness, making my workflow significantly more efficient. However, I was surprised by how loud the fans get, even during simple tasks like using Microsoft Word.  Additionally, I've experienced occasional stuttering and brief freezes when running moderately demanding applications, which is concerning for a machine at this price point. Despite these drawbacks, this workstation's raw power and AI capabilities are undeniable.",
            id: '74',
            language: 'en'
          },
          {
            text: 'Great Product - would buy it again ,Love the speed of the Precision & how it works with the other Microsoft products',
            id: '75',
            language: 'en'
          },
          {
            text: "Fantastic laptop ,This laptop is a powerhouse! It's speedy, doesn't overheat, handles my copious number of open tabs, and the Copilot key really comes in handy.",
            id: '76',
            language: 'en'
          },
          {
            text: 'Excellent, powerful Linux laptop for software development ,I am a software engineer, and I wanted a powerful machine that could perform a variety of heavy, long-term workloads. I am not disappointed; this is one of the fastest computers I have ever used.\n' +
              '\n' +
              'I am also happy to report that the Linux version of this laptop is working perfectly well, including with external monitors and Bluetooth accessories.',
            id: '77',
            language: 'en'
          },
          {
            text: "Great product ,I've only had it for a few days - so far it's great, replacing a excellent DELL laptop that I had for 7 years",
            id: '78',
            language: 'en'
          },
          {
            text: "So far so good... ,This machine seem to perform well with all of the work load that I have thrown at it surprisingly and Dell's Drivers support is AMAZING!",
            id: '79',
            language: 'en'
          },
          {
            text: "Strong Workstation for Developers/IT Professionals ,I've tested this machine for a month, and it has never had an issue keeping up of the demands of an IT Professional. We're moving to leverage them for our Dev teams and support teams that code moving forward.",
            id: '80',
            language: 'en'
          },
          {
            text: 'A video editing boss ,This high end 16 inch 4k touch is a great size. It proves its capabilities with excellent sound and connectivity. I use a dell dock to expand its connectivity. The weight is welcome and reassures this laptop is built like a luxury car. Dell has its own drivers tuneup software which makes firmware and driver updates seamless. The keyboard is gentle and quiet. Videography encompasses both photography and graphic arts and this build handles anything i desire to accomplish.',
            id: '81',
            language: 'en'
          },
          {
            text: 'No 10-key ,The lesser model, Mobile Precision 3591, has a 10-key.  This one does not.',
            id: '82',
            language: 'en'
          },
          {
            text: 'I lot of power in a portable platform ,We chose this unit and configuration specifically to build, train and test ML models. The RTX5000 GPU performs better than expected with training, and having the i9 Ultra allows us to test user experience with pre-trained models. Having 16GB of VRAM on the RTX also allows us to use larger models that we would ordinarily distribute to desktop users.',
            id: '83',
            language: 'en'
          },
          {
            text: 'Precision 5690 ,The ligth weight, back lit keyboards, and charging via the WD19DCS docking station are great features.  I would recommend the addition of a numeric keypad and at least one addition USBC port.  An ethernet port would also be handy but not necessarily needed given wireless networking and networking via the WD19DCS docking station.',
            id: '84',
            language: 'en'
          },
          {
            text: `Great 15'6" Precision laptop ,Intel processsor is fast, responses well. Opens Adobes design & photo editing software with ease. Not too heavy to carry while traveling. Display is awesome to look at. Overall a great laptop!`,
            id: '85',
            language: 'en'
          },
          {
            text: "Very happy with the new Precision so far! ,It's still early, but the look and feel of it are great and the basic functionality of the keyboard, webcam and all that is quite nice. My only complaint is that it doesn't have a single USB-A port.",
            id: '86',
            language: 'en'
          },
          {
            text: 'This is a great Laptop ,I have been using this for a couple of weeks not and it has worked amazingly.  The laptop monitor is clear and crisp. It has been a pleasure to have.  The hardware configuration is perfect for my use case.',
            id: '87',
            language: 'en'
          },
          {
            text: 'Will not buy it again ,It is very bulky and heavy.  As expensive as this was (over $7K), it takes a long time to boot.  Mac is much, much faster and sleeker.  Also, the battery drains fast, even for a larger battery option.  \n' +
              '\n' +
              'Mistake',
            id: '88',
            language: 'en'
          },
          {
            text: "Phenomenal workstation. Light, quiet, and powerful. ,I'm loving my new 5690 workstation. It's lightweight for easy travel, quiet when I'm working on most tasks, and powerful enough that I can play the latest games on my workstation when I'm done for the day.",
            id: '89',
            language: 'en'
          },
          {
            text: 'After 30 years as a loyal customer, no more Dell purchases ,i have purchased at least 10 servers and 30 computer workstations from Dell over the last 30 years, but support has been lacking and the customer service is nil compared to earlier years.\n' +
              '\n' +
              'I am very disappointed in my last few communications with Dell.',
            id: '90',
            language: 'en'
          },
          {
            text: "Attractive build specs that didn't require customization ,Specs were adequate off-the-shelf without any customization although making an available extra 16GB of RAM would have made it perfect. Very fast. Will do well for most tasks not requiring heavy duty processing. Separate NVIDIA GPU board is a plus. Including a USB C to USB 3 adapter was a thoughtful touch. \n" +
              '\n' +
              'Great if needed in a hurry. Zero build time so I had it within three days. \n' +
              '\n' +
              "Don't throw out the box it comes in because vital info such as the MAC address needed to access a network and set up the machine is printed on the box. I didn't see it on the computer itself.",
            id: '91',
            language: 'en'
          },
          {
            text: 'Great product for Power Users ,Yes the product is a bit heavy and it might seem bulky, but this product has power for developing or even gaming...and the graphics are amazing. I wish the lid opened easier but most Power Users will be leaving lid open all the time anyway. :)',
            id: '92',
            language: 'en'
          },
          {
            text: 'Great Unit, Very Fast ,This is a great unit, well built and feels good on your lap. Great performance as well.',
            id: '93',
            language: 'en'
          },
          {
            text: 'Long-time Dell customer ,My new Dell laptop is now my only computer, replacing both my desktop and my old laptop. I am retired, so my use is personal communication, spreadsheets and genealogy. Responsiveness and speed are greatly appreciated.',
            id: '94',
            language: 'en'
          },
          {
            text: 'Workhorse with a very nice screen ,I really enjoyed working with this laptop. The sleek features and nice screen give off a very clean look. The 32gb of Ram made running known memory hungry programs easy. My main complaint is that even though the aluminum chassis is nice, it does make the laptop fairly heavy and weighed down any bags I used to bring with me.',
            id: '95',
            language: 'en'
          },
          {
            text: "Great high-powered PC ,This laptop offers an excellent tactile experience with its soft rubber-coated keyboard and hand rests, making it comfortable for extended use. The keys feel solid, providing a satisfying typing experience, and the processor is a powerhouse capable of handling any task, from intensive graphic design to multitasking. Overall, it's a fantastic choice for both professional and personal use, especially for anyone needing a graphics-heavy workhorse. Highly recommended!",
            id: '96',
            language: 'en'
          },
          {
            text: 'Why did they raise the price so much? ,Dell keeps jacking up their prices and making the laptops worse and worse.  Bluetooth issues, heat issues, static freeze ups and more.  2025 will definitely be the year we try and find something else to make up our fleet of laptops.',
            id: '97',
            language: 'en'
          },
          {
            text: "Great Laptop - Sometimes Loud Fans ,The Dell Precision 5690 Workstation - AI Ready (with Intel Core Ultra i7, 4090 GPU, and 32GB RAM) is a powerhouse for AI tasks.  It handles complex algorithms with incredible speed and smoothness, making my workflow significantly more efficient. However, I was surprised by how loud the fans get, even during simple tasks like using Microsoft Word.  Additionally, I've experienced occasional stuttering and brief freezes when running moderately demanding applications, which is concerning for a machine at this price point. Despite these drawbacks, this workstation's raw power and AI capabilities are undeniable.",
            id: '98',
            language: 'en'
          },
          {
            text: "Dell is helping make dreams come true for audio creators ,In the competitive world of audio production, having the right tools can make all the difference between good and extraordinary work. That's why we're incredibly grateful to Dell Technologies for their generous sponsorship of our Biannual Sonic Dash competition (sonicdash.nyc), providing our grand prize winner with the Dell Precision 5690 laptop – a powerhouse machine worth over $5,000 that's specifically designed for professional creative work.\n" +
              "This isn't just about providing hardware; it's about Dell's commitment to supporting talent in the audio industry. The Precision 5690 represents the kind of professional-grade equipment that many independent creators dream of working with. With its exceptional processing power and audio capabilities, this laptop will enable our winner to take their creative work to the next level, handling complex audio processing tasks with ease.\n" +
              "What makes this sponsorship particularly meaningful is how it aligns with our competition's goal of fostering innovation in audio storytelling. While participants have just 48 hours to create their pieces, the winner will have a tool that can serve them for years to come, opening doors to more ambitious projects and professional opportunities. This isn't just a prize – it's a career-changing resource for someone's profession journey in audio production.\n" +
              "Dell's support, alongside their industry expert Cindy Olivo serving as one of our judges, demonstrates their understanding of what creators need to succeed in today's digital landscape. They're not just providing technology; they're investing in the future of audio storytelling and helping make dreams become reality for talented creators.\n" +
              "This kind of support from industry leaders like Dell is invaluable for audio creators, and we're proud to have them as a partner in our mission to discover and encourage new voices in audio storytelling.",
            id: '99',
            language: 'en'
          }
        ]);

    })

    test('testing call with latitude 15 5550 laptop', async () => {
        const productId = 'latitude-15-5550-laptop';
        const size = 25;
        const pages = 3;
        const date = 0;
        
        removeProduct(productId);
        
        const comments = await ReviewService.getComments(size, pages, productId, date);

        expect(comments.length).toBe(100);
        expect(comments).toEqual([
          {
            text: 'Smart-Card not option ,I returned Latitude 5550 items because they did not provide a smart-card option, but were in the text as an option, in the 3-D pictures online, and yet were not option at this time.   Can Dell please add a "update" feature to all your products (perhaps a separate team at Dell) to express somehow in highlight somewhere in the Online, 3-D view, or Online Manuals (or PDFs) that certain options are not available except by special orders ?  Instead I have opted for the Precision 3591 w/ smart-card.',
            id: '0',
            language: 'en'
          },
          {
            text: "Yes ,This is a great laptop. I'm enjoying it very much.",
            id: '1',
            language: 'en'
          },
          {
            text: 'Love this laptop ,Practical, easy to use and very pretty',
            id: '2',
            language: 'en'
          },
          {
            text: 'I would purchase this again ,I use this laptop for work, it works very well',
            id: '3',
            language: 'en'
          },
          {
            text: 'Laptop great Delivery poor ,This is the second time I purchase a Dell laptop and your relationship with FedEx delivery is not consistent.  Your systems do not communicate with each other and you keep on changing the delivery date.',
            id: '4',
            language: 'en'
          },
          {
            text: 'Solid notebook at a great price point ,The build quality is top notch as expected with this level of notebook. Great performance for an Office machine. Keyboard, trackpad, camera and mic all do the trick. Super light weight and the battery lasts for a full day. Really, all the modern features you could want. I have been using my notebook as my daily driver for the past month or so and the experience has been stellar.',
            id: '5',
            language: 'en'
          },
          {
            text: "Yes, I  would purchase this product again. ,I use this product for all my home computer needs, as well as all of my projects as a writer.  It's a joy learning it's amazing capability and functionality.",
            id: '6',
            language: 'en'
          },
          {
            text: `Perfect for me ,The dell latitude 5550 has been a great PC for my end users. It's not too heavy, relatively quiet, and has all of he connections we need to pop into meetings and conference rooms around the office. It pairs great with a Dell WD-19 docking station and a couple 24" monitors.`,
            id: '7',
            language: 'en'
          },
          {
            text: "Happy Dell Cosumer ,I have constantly relied on Dell's product for my business. Dell laptops are heavy duty, customer support and service are experienced and prompt.\n" +
              'Viva Dell',
            id: '8',
            language: 'en'
          },
          {
            text: 'Laptop performs as expected ,We use this laptop during business hours.  It performs as expected, pretty fast with having multiple applications open but the battery life is only 3-6 hours depending on the task.  Being a new computer I would expect the batter life to last for at least 8+ hours.  I unplug it at night and put in my work bag (sleep mode) and before I get to the office the next morning, the battery is dead.  other than the battery life, the computer is pretty fast and efficient.',
            id: '9',
            language: 'en'
          },
          {
            text: "Terrible ,I would give zero stars if I could. This computer has given me nothing but problems right out of the box. If I hadn't been so overwhelmed with other things in my life at the time, I would have immediately taken it back for a refund. I now regret that I didn't. \n" +
              '\n' +
              `This laptop computer is only about 8 months old and already doesn't work. Out of the many computers I've owned, none have ever given me issues this quickly. From constantly sending me to a blue "Recovery" screen and other error screens multiple times a week to now having an issue with the charging port, this computer has been more trouble than it is worth. Now it won't even turn on because it won't charge, making it completely unusable. \n` +
              '\n' +
              'Although it is still under warranty, Dell wants to charge me money just to speak to someone about it — not including whatever the cost would be to actually repair the issue. \n' +
              '\n' +
              "Keep in mind also, this is a lightly used computer. I mostly use my phone for everything and only purchased this to use when an actual PC is necessary. So it's not as if this is being heavily used. There is simply no reason to have the amount of issues I'm having in under a year of owning this piece of junk. \n" +
              '\n' +
              "It also doesn't feel right for me to have to pay for repairs already when the computer is not even a year old and barely used. Guess I'll now have to cough up more money to buy an actual working computer, which is money I was NOT planning to have to spend so soon.",
            id: '10',
            language: 'en'
          },
          {
            text: 'This is my second personal Dell Latitude and love it. ,my everything',
            id: '11',
            language: 'en'
          },
          {
            text: 'So far so good ,Loving it so far.',
            id: '12',
            language: 'en'
          },
          {
            text: "Laptop 5550 ,User-friendly, lightweight, built in lit keyboard nice touch. Multiple side usb outlet to connect accessories. I'm still learning to explore more",
            id: '13',
            language: 'en'
          },
          {
            text: 'Solid machine, still a reasonable price ,Purchased for a client, handles her workflow brilliantly and should easily last her four or five years before her next upgrade',
            id: '14',
            language: 'en'
          },
          {
            text: 'Very light! ,I bought this laptop based on weight. So far so good for functionality 😊',
            id: '15',
            language: 'en'
          },
          {
            text: 'Computer works fine ,I am very happy with my Latitude 5550. The only thing was the delivery: it was scheduled on Feb 12 2025 but was delivered ONE WEEK later. I subscribed to receive delivery alerts but did not get anything. When following the tracking number, I learned that the delivery was posponed.\n' +
              'Dell should check its communication system and do business with a better delivering company.',
            id: '16',
            language: 'en'
          },
          {
            text: 'So far it is a great replacement ,I purchased this to replace a Latitude purchased in 2020, mainly because I needed 1Tb of on board storage.  Working great so far!',
            id: '17',
            language: 'en'
          },
          {
            text: "I would purchase this item again ,It's a great laptop for work, it runs fast and I have not had any issues.",
            id: '18',
            language: 'en'
          },
          {
            text: 'Great Laptop ,This laptop is thin enough to carry, yet large enough to not have to squint to see the screen.',
            id: '19',
            language: 'en'
          },
          {
            text: 'Struggle ,I always struggle to make contact with Dell account managers to purchase dell laptops globally - AUS is a little better. US probably the worst and my UK account manager, with whom I make most of my purchases appears to have no control over this.',
            id: '20',
            language: 'en'
          },
          {
            text: 'Great laptop ,very fast, I use this for my accounting business',
            id: '21',
            language: 'en'
          },
          {
            text: 'Webcam backlight issue ,If you have your webcam on at night when it is dark in the room and you move away from the camera, the camera will not be able to detect the light from your face so the camera will shut down.',
            id: '22',
            language: 'en'
          },
          {
            text: 'I would buy rthis product again ,It is my main home computer. It is fast and portable,',
            id: '23',
            language: 'en'
          },
          {
            text: 'I would buy this product again ,I use this product for work. I have been very pleased.',
            id: '24',
            language: 'en'
          },
          {
            text: "Yes ,This is a great laptop. I'm enjoying it very much.",
            id: '25',
            language: 'en'
          },
          {
            text: 'Love this laptop ,Practical, easy to use and very pretty',
            id: '26',
            language: 'en'
          },
          {
            text: 'I would purchase this again ,I use this laptop for work, it works very well',
            id: '27',
            language: 'en'
          },
          {
            text: 'Laptop great Delivery poor ,This is the second time I purchase a Dell laptop and your relationship with FedEx delivery is not consistent.  Your systems do not communicate with each other and you keep on changing the delivery date.',
            id: '28',
            language: 'en'
          },
          {
            text: 'Solid notebook at a great price point ,The build quality is top notch as expected with this level of notebook. Great performance for an Office machine. Keyboard, trackpad, camera and mic all do the trick. Super light weight and the battery lasts for a full day. Really, all the modern features you could want. I have been using my notebook as my daily driver for the past month or so and the experience has been stellar.',
            id: '29',
            language: 'en'
          },
          {
            text: "Yes, I  would purchase this product again. ,I use this product for all my home computer needs, as well as all of my projects as a writer.  It's a joy learning it's amazing capability and functionality.",
            id: '30',
            language: 'en'
          },
          {
            text: `Perfect for me ,The dell latitude 5550 has been a great PC for my end users. It's not too heavy, relatively quiet, and has all of he connections we need to pop into meetings and conference rooms around the office. It pairs great with a Dell WD-19 docking station and a couple 24" monitors.`,
            id: '31',
            language: 'en'
          },
          {
            text: "Happy Dell Cosumer ,I have constantly relied on Dell's product for my business. Dell laptops are heavy duty, customer support and service are experienced and prompt.\n" +
              'Viva Dell',
            id: '32',
            language: 'en'
          },
          {
            text: 'Laptop performs as expected ,We use this laptop during business hours.  It performs as expected, pretty fast with having multiple applications open but the battery life is only 3-6 hours depending on the task.  Being a new computer I would expect the batter life to last for at least 8+ hours.  I unplug it at night and put in my work bag (sleep mode) and before I get to the office the next morning, the battery is dead.  other than the battery life, the computer is pretty fast and efficient.',
            id: '33',
            language: 'en'
          },
          {
            text: "Terrible ,I would give zero stars if I could. This computer has given me nothing but problems right out of the box. If I hadn't been so overwhelmed with other things in my life at the time, I would have immediately taken it back for a refund. I now regret that I didn't. \n" +
              '\n' +
              `This laptop computer is only about 8 months old and already doesn't work. Out of the many computers I've owned, none have ever given me issues this quickly. From constantly sending me to a blue "Recovery" screen and other error screens multiple times a week to now having an issue with the charging port, this computer has been more trouble than it is worth. Now it won't even turn on because it won't charge, making it completely unusable. \n` +
              '\n' +
              'Although it is still under warranty, Dell wants to charge me money just to speak to someone about it — not including whatever the cost would be to actually repair the issue. \n' +
              '\n' +
              "Keep in mind also, this is a lightly used computer. I mostly use my phone for everything and only purchased this to use when an actual PC is necessary. So it's not as if this is being heavily used. There is simply no reason to have the amount of issues I'm having in under a year of owning this piece of junk. \n" +
              '\n' +
              "It also doesn't feel right for me to have to pay for repairs already when the computer is not even a year old and barely used. Guess I'll now have to cough up more money to buy an actual working computer, which is money I was NOT planning to have to spend so soon.",
            id: '34',
            language: 'en'
          },
          {
            text: 'This is my second personal Dell Latitude and love it. ,my everything',
            id: '35',
            language: 'en'
          },
          {
            text: 'So far so good ,Loving it so far.',
            id: '36',
            language: 'en'
          },
          {
            text: "Laptop 5550 ,User-friendly, lightweight, built in lit keyboard nice touch. Multiple side usb outlet to connect accessories. I'm still learning to explore more",
            id: '37',
            language: 'en'
          },
          {
            text: 'Solid machine, still a reasonable price ,Purchased for a client, handles her workflow brilliantly and should easily last her four or five years before her next upgrade',
            id: '38',
            language: 'en'
          },
          {
            text: 'Very light! ,I bought this laptop based on weight. So far so good for functionality 😊',
            id: '39',
            language: 'en'
          },
          {
            text: 'Computer works fine ,I am very happy with my Latitude 5550. The only thing was the delivery: it was scheduled on Feb 12 2025 but was delivered ONE WEEK later. I subscribed to receive delivery alerts but did not get anything. When following the tracking number, I learned that the delivery was posponed.\n' +
              'Dell should check its communication system and do business with a better delivering company.',
            id: '40',
            language: 'en'
          },
          {
            text: 'So far it is a great replacement ,I purchased this to replace a Latitude purchased in 2020, mainly because I needed 1Tb of on board storage.  Working great so far!',
            id: '41',
            language: 'en'
          },
          {
            text: "I would purchase this item again ,It's a great laptop for work, it runs fast and I have not had any issues.",
            id: '42',
            language: 'en'
          },
          {
            text: 'Great Laptop ,This laptop is thin enough to carry, yet large enough to not have to squint to see the screen.',
            id: '43',
            language: 'en'
          },
          {
            text: 'Struggle ,I always struggle to make contact with Dell account managers to purchase dell laptops globally - AUS is a little better. US probably the worst and my UK account manager, with whom I make most of my purchases appears to have no control over this.',
            id: '44',
            language: 'en'
          },
          {
            text: 'Great laptop ,very fast, I use this for my accounting business',
            id: '45',
            language: 'en'
          },
          {
            text: 'Webcam backlight issue ,If you have your webcam on at night when it is dark in the room and you move away from the camera, the camera will not be able to detect the light from your face so the camera will shut down.',
            id: '46',
            language: 'en'
          },
          {
            text: 'I would buy rthis product again ,It is my main home computer. It is fast and portable,',
            id: '47',
            language: 'en'
          },
          {
            text: 'I would buy this product again ,I use this product for work. I have been very pleased.',
            id: '48',
            language: 'en'
          },
          {
            text: "Sent it back ,This item was defective and sucked 20+ hours of my life that I will never get back. After extensive troubleshooting on my own (and I'm no rookie to laptops or Dells) and extensive technical support, it appears I got a lemon. My HDMI port on the side worked erratically, meaning sometimes my external monitor would be detected, and other times it would not. I'd shut my computer to sleep, wake back up, and settings would be changed. Incredibly frustrating. Plugged my old laptop back in and was never so happy to box something up and send it back!",
            id: '49',
            language: 'en'
          },
          {
            text: 'Love this laptop ,Practical, easy to use and very pretty',
            id: '50',
            language: 'en'
          },
          {
            text: 'I would purchase this again ,I use this laptop for work, it works very well',
            id: '51',
            language: 'en'
          },
          {
            text: 'Laptop great Delivery poor ,This is the second time I purchase a Dell laptop and your relationship with FedEx delivery is not consistent.  Your systems do not communicate with each other and you keep on changing the delivery date.',
            id: '52',
            language: 'en'
          },
          {
            text: 'Solid notebook at a great price point ,The build quality is top notch as expected with this level of notebook. Great performance for an Office machine. Keyboard, trackpad, camera and mic all do the trick. Super light weight and the battery lasts for a full day. Really, all the modern features you could want. I have been using my notebook as my daily driver for the past month or so and the experience has been stellar.',
            id: '53',
            language: 'en'
          },
          {
            text: "Yes, I  would purchase this product again. ,I use this product for all my home computer needs, as well as all of my projects as a writer.  It's a joy learning it's amazing capability and functionality.",
            id: '54',
            language: 'en'
          },
          {
            text: `Perfect for me ,The dell latitude 5550 has been a great PC for my end users. It's not too heavy, relatively quiet, and has all of he connections we need to pop into meetings and conference rooms around the office. It pairs great with a Dell WD-19 docking station and a couple 24" monitors.`,
            id: '55',
            language: 'en'
          },
          {
            text: "Happy Dell Cosumer ,I have constantly relied on Dell's product for my business. Dell laptops are heavy duty, customer support and service are experienced and prompt.\n" +
              'Viva Dell',
            id: '56',
            language: 'en'
          },
          {
            text: 'Laptop performs as expected ,We use this laptop during business hours.  It performs as expected, pretty fast with having multiple applications open but the battery life is only 3-6 hours depending on the task.  Being a new computer I would expect the batter life to last for at least 8+ hours.  I unplug it at night and put in my work bag (sleep mode) and before I get to the office the next morning, the battery is dead.  other than the battery life, the computer is pretty fast and efficient.',
            id: '57',
            language: 'en'
          },
          {
            text: "Terrible ,I would give zero stars if I could. This computer has given me nothing but problems right out of the box. If I hadn't been so overwhelmed with other things in my life at the time, I would have immediately taken it back for a refund. I now regret that I didn't. \n" +
              '\n' +
              `This laptop computer is only about 8 months old and already doesn't work. Out of the many computers I've owned, none have ever given me issues this quickly. From constantly sending me to a blue "Recovery" screen and other error screens multiple times a week to now having an issue with the charging port, this computer has been more trouble than it is worth. Now it won't even turn on because it won't charge, making it completely unusable. \n` +
              '\n' +
              'Although it is still under warranty, Dell wants to charge me money just to speak to someone about it — not including whatever the cost would be to actually repair the issue. \n' +
              '\n' +
              "Keep in mind also, this is a lightly used computer. I mostly use my phone for everything and only purchased this to use when an actual PC is necessary. So it's not as if this is being heavily used. There is simply no reason to have the amount of issues I'm having in under a year of owning this piece of junk. \n" +
              '\n' +
              "It also doesn't feel right for me to have to pay for repairs already when the computer is not even a year old and barely used. Guess I'll now have to cough up more money to buy an actual working computer, which is money I was NOT planning to have to spend so soon.",
            id: '58',
            language: 'en'
          },
          {
            text: 'This is my second personal Dell Latitude and love it. ,my everything',
            id: '59',
            language: 'en'
          },
          {
            text: 'So far so good ,Loving it so far.',
            id: '60',
            language: 'en'
          },
          {
            text: "Laptop 5550 ,User-friendly, lightweight, built in lit keyboard nice touch. Multiple side usb outlet to connect accessories. I'm still learning to explore more",
            id: '61',
            language: 'en'
          },
          {
            text: 'Solid machine, still a reasonable price ,Purchased for a client, handles her workflow brilliantly and should easily last her four or five years before her next upgrade',
            id: '62',
            language: 'en'
          },
          {
            text: 'Very light! ,I bought this laptop based on weight. So far so good for functionality 😊',
            id: '63',
            language: 'en'
          },
          {
            text: 'Computer works fine ,I am very happy with my Latitude 5550. The only thing was the delivery: it was scheduled on Feb 12 2025 but was delivered ONE WEEK later. I subscribed to receive delivery alerts but did not get anything. When following the tracking number, I learned that the delivery was posponed.\n' +
              'Dell should check its communication system and do business with a better delivering company.',
            id: '64',
            language: 'en'
          },
          {
            text: 'So far it is a great replacement ,I purchased this to replace a Latitude purchased in 2020, mainly because I needed 1Tb of on board storage.  Working great so far!',
            id: '65',
            language: 'en'
          },
          {
            text: "I would purchase this item again ,It's a great laptop for work, it runs fast and I have not had any issues.",
            id: '66',
            language: 'en'
          },
          {
            text: 'Great Laptop ,This laptop is thin enough to carry, yet large enough to not have to squint to see the screen.',
            id: '67',
            language: 'en'
          },
          {
            text: 'Struggle ,I always struggle to make contact with Dell account managers to purchase dell laptops globally - AUS is a little better. US probably the worst and my UK account manager, with whom I make most of my purchases appears to have no control over this.',
            id: '68',
            language: 'en'
          },
          {
            text: 'Great laptop ,very fast, I use this for my accounting business',
            id: '69',
            language: 'en'
          },
          {
            text: 'Webcam backlight issue ,If you have your webcam on at night when it is dark in the room and you move away from the camera, the camera will not be able to detect the light from your face so the camera will shut down.',
            id: '70',
            language: 'en'
          },
          {
            text: 'I would buy rthis product again ,It is my main home computer. It is fast and portable,',
            id: '71',
            language: 'en'
          },
          {
            text: 'I would buy this product again ,I use this product for work. I have been very pleased.',
            id: '72',
            language: 'en'
          },
          {
            text: "Sent it back ,This item was defective and sucked 20+ hours of my life that I will never get back. After extensive troubleshooting on my own (and I'm no rookie to laptops or Dells) and extensive technical support, it appears I got a lemon. My HDMI port on the side worked erratically, meaning sometimes my external monitor would be detected, and other times it would not. I'd shut my computer to sleep, wake back up, and settings would be changed. Incredibly frustrating. Plugged my old laptop back in and was never so happy to box something up and send it back!",
            id: '73',
            language: 'en'
          },
          {
            text: 'Dell equipment has always been reliable ,I have been using Dell laptops since 2006, when I started my consulting business. The single most important feature to me is product reliability; the second one is support, and Dell always meets those two needs for me.',
            id: '74',
            language: 'en'
          },
          {
            text: 'I would purchase this again ,I use this laptop for work, it works very well',
            id: '75',
            language: 'en'
          },
          {
            text: 'Laptop great Delivery poor ,This is the second time I purchase a Dell laptop and your relationship with FedEx delivery is not consistent.  Your systems do not communicate with each other and you keep on changing the delivery date.',
            id: '76',
            language: 'en'
          },
          {
            text: 'Solid notebook at a great price point ,The build quality is top notch as expected with this level of notebook. Great performance for an Office machine. Keyboard, trackpad, camera and mic all do the trick. Super light weight and the battery lasts for a full day. Really, all the modern features you could want. I have been using my notebook as my daily driver for the past month or so and the experience has been stellar.',
            id: '77',
            language: 'en'
          },
          {
            text: "Yes, I  would purchase this product again. ,I use this product for all my home computer needs, as well as all of my projects as a writer.  It's a joy learning it's amazing capability and functionality.",
            id: '78',
            language: 'en'
          },
          {
            text: `Perfect for me ,The dell latitude 5550 has been a great PC for my end users. It's not too heavy, relatively quiet, and has all of he connections we need to pop into meetings and conference rooms around the office. It pairs great with a Dell WD-19 docking station and a couple 24" monitors.`,
            id: '79',
            language: 'en'
          },
          {
            text: "Happy Dell Cosumer ,I have constantly relied on Dell's product for my business. Dell laptops are heavy duty, customer support and service are experienced and prompt.\n" +
              'Viva Dell',
            id: '80',
            language: 'en'
          },
          {
            text: 'Laptop performs as expected ,We use this laptop during business hours.  It performs as expected, pretty fast with having multiple applications open but the battery life is only 3-6 hours depending on the task.  Being a new computer I would expect the batter life to last for at least 8+ hours.  I unplug it at night and put in my work bag (sleep mode) and before I get to the office the next morning, the battery is dead.  other than the battery life, the computer is pretty fast and efficient.',
            id: '81',
            language: 'en'
          },
          {
            text: "Terrible ,I would give zero stars if I could. This computer has given me nothing but problems right out of the box. If I hadn't been so overwhelmed with other things in my life at the time, I would have immediately taken it back for a refund. I now regret that I didn't. \n" +
              '\n' +
              `This laptop computer is only about 8 months old and already doesn't work. Out of the many computers I've owned, none have ever given me issues this quickly. From constantly sending me to a blue "Recovery" screen and other error screens multiple times a week to now having an issue with the charging port, this computer has been more trouble than it is worth. Now it won't even turn on because it won't charge, making it completely unusable. \n` +
              '\n' +
              'Although it is still under warranty, Dell wants to charge me money just to speak to someone about it — not including whatever the cost would be to actually repair the issue. \n' +
              '\n' +
              "Keep in mind also, this is a lightly used computer. I mostly use my phone for everything and only purchased this to use when an actual PC is necessary. So it's not as if this is being heavily used. There is simply no reason to have the amount of issues I'm having in under a year of owning this piece of junk. \n" +
              '\n' +
              "It also doesn't feel right for me to have to pay for repairs already when the computer is not even a year old and barely used. Guess I'll now have to cough up more money to buy an actual working computer, which is money I was NOT planning to have to spend so soon.",
            id: '82',
            language: 'en'
          },
          {
            text: 'This is my second personal Dell Latitude and love it. ,my everything',
            id: '83',
            language: 'en'
          },
          {
            text: 'So far so good ,Loving it so far.',
            id: '84',
            language: 'en'
          },
          {
            text: "Laptop 5550 ,User-friendly, lightweight, built in lit keyboard nice touch. Multiple side usb outlet to connect accessories. I'm still learning to explore more",
            id: '85',
            language: 'en'
          },
          {
            text: 'Solid machine, still a reasonable price ,Purchased for a client, handles her workflow brilliantly and should easily last her four or five years before her next upgrade',
            id: '86',
            language: 'en'
          },
          {
            text: 'Very light! ,I bought this laptop based on weight. So far so good for functionality 😊',
            id: '87',
            language: 'en'
          },
          {
            text: 'Computer works fine ,I am very happy with my Latitude 5550. The only thing was the delivery: it was scheduled on Feb 12 2025 but was delivered ONE WEEK later. I subscribed to receive delivery alerts but did not get anything. When following the tracking number, I learned that the delivery was posponed.\n' +
              'Dell should check its communication system and do business with a better delivering company.',
            id: '88',
            language: 'en'
          },
          {
            text: 'So far it is a great replacement ,I purchased this to replace a Latitude purchased in 2020, mainly because I needed 1Tb of on board storage.  Working great so far!',
            id: '89',
            language: 'en'
          },
          {
            text: "I would purchase this item again ,It's a great laptop for work, it runs fast and I have not had any issues.",
            id: '90',
            language: 'en'
          },
          {
            text: 'Great Laptop ,This laptop is thin enough to carry, yet large enough to not have to squint to see the screen.',
            id: '91',
            language: 'en'
          },
          {
            text: 'Struggle ,I always struggle to make contact with Dell account managers to purchase dell laptops globally - AUS is a little better. US probably the worst and my UK account manager, with whom I make most of my purchases appears to have no control over this.',
            id: '92',
            language: 'en'
          },
          {
            text: 'Great laptop ,very fast, I use this for my accounting business',
            id: '93',
            language: 'en'
          },
          {
            text: 'Webcam backlight issue ,If you have your webcam on at night when it is dark in the room and you move away from the camera, the camera will not be able to detect the light from your face so the camera will shut down.',
            id: '94',
            language: 'en'
          },
          {
            text: 'I would buy rthis product again ,It is my main home computer. It is fast and portable,',
            id: '95',
            language: 'en'
          },
          {
            text: 'I would buy this product again ,I use this product for work. I have been very pleased.',
            id: '96',
            language: 'en'
          },
          {
            text: "Sent it back ,This item was defective and sucked 20+ hours of my life that I will never get back. After extensive troubleshooting on my own (and I'm no rookie to laptops or Dells) and extensive technical support, it appears I got a lemon. My HDMI port on the side worked erratically, meaning sometimes my external monitor would be detected, and other times it would not. I'd shut my computer to sleep, wake back up, and settings would be changed. Incredibly frustrating. Plugged my old laptop back in and was never so happy to box something up and send it back!",
            id: '97',
            language: 'en'
          },
          {
            text: 'Dell equipment has always been reliable ,I have been using Dell laptops since 2006, when I started my consulting business. The single most important feature to me is product reliability; the second one is support, and Dell always meets those two needs for me.',
            id: '98',
            language: 'en'
          },
          {
            text: 'DO NOT BUY this laptop, lots of performance issues ,DO NOT BUY this laptop as it having lots of Performance issues. My laptop HDD, Wifi and Bluetooth Adapter got replaced during repair. Customer server is awful, removed MS Office 365 while returning back from repair as ask me to contact Microsoft which is bizarre.',
            id: '99',
            language: 'en'
          }
        ]);
    })

    test('testing call with incorrect product id', async () => {
      const productId = 'test';
      const size = 25;
      const pages = 3;
      const date = 0;
      
      const comments = await ReviewService.getComments(size, pages, productId, date);

      expect(comments).toEqual([]);
    })

    test('it should stop fetching if maxPages is reached', async () => {
      const productId = 'precision-16-5690-laptop';

      const result = await ReviewService.getComments(2, 0, productId, 0); // Only 1 page will be fetched
      expect(result.length).toBe(2);
      removeProduct(productId);
    })
})

describe('testing getSentiment', () => {
  test('To calculate sentiment score and confidence', async () => {
    const fakeComments = [
      { text: 'Great product!', id: '1', language: 'en' },
      { text: 'Very bad.', id: '2', language: 'en' },
    ];
    const mockSentimentResponse = [
      { sentiment: 'positive', sentences: [{ opinions: [{ target: { text: 'product', sentiment: 'positive' } }] }] },
      { sentiment: 'negative', sentences: [{ opinions: [{ target: { text: 'bad', sentiment: 'negative' } }] }] },
    ];

    const fakeClient = {
      analyzeSentiment: jest.fn().mockResolvedValueOnce(mockSentimentResponse),
    };
    mockedTextAnalyticsClient.mockImplementationOnce(() => fakeClient as any);
    mockedAzureKeyCredential.mockImplementationOnce(() => fakeClient as any);
    
    const result = await ReviewService.createSentiment(fakeComments, fakeClient as any);
    
    expect(result.score).toBeGreaterThan(0);
    expect(result.confidenceLevel).toBeGreaterThan(0);
    expect(result.features).toHaveProperty('bad');
  })

  test('Test with no reviews', async () => {
    const fakeComments: ReviewComment[] = [];
    const mockSentimentResponse: never[] = [];

    const fakeClient = {
      analyzeSentiment: jest.fn().mockResolvedValueOnce(mockSentimentResponse),
    };
    mockedTextAnalyticsClient.mockImplementationOnce(() => fakeClient as any);
    mockedAzureKeyCredential.mockImplementationOnce(() => fakeClient as any);
    
    const result = await ReviewService.createSentiment(fakeComments, fakeClient as any);
    
    expect(result.score).toBe(NaN);
    expect(result.confidenceLevel).toBe(0);
    expect(result.features).toStrictEqual({});
  })

  test('To calculate with all banned features', async () => {
    const fakeComments = [
      { text: 'Great product!', id: '1', language: 'en' },
      { text: 'Evil computer, despicable!', id: '2', language: 'en' },
      { text: 'I love dell!', id: '3', language: 'en' },
      { text: 'Abhorrent delivery', id: '4', language: 'en' },
    ];
    const mockSentimentResponse = [
      { sentiment: 'positive', sentences: [{ opinions: [{ target: { text: 'product', sentiment: 'positive' } }] }] },
      { sentiment: 'negative', sentences: [{ opinions: [{ target: { text: 'computer', sentiment: 'negative' } }] }] },
      { sentiment: 'positive', sentences: [{ opinions: [{ target: { text: 'dell', sentiment: 'positive' } }] }] },
      { sentiment: 'negative', sentences: [{ opinions: [{ target: { text: 'delivery', sentiment: 'negative' } }] }] },
    ];

    const fakeClient = {
      analyzeSentiment: jest.fn().mockResolvedValueOnce(mockSentimentResponse),
    };
    mockedTextAnalyticsClient.mockImplementationOnce(() => fakeClient as any);
    mockedAzureKeyCredential.mockImplementationOnce(() => fakeClient as any);
    
    const result = await ReviewService.createSentiment(fakeComments, fakeClient as any);
    
    expect(result.score).toBeGreaterThan(0);
    expect(result.confidenceLevel).toBeGreaterThan(0);
    expect(result.features).toStrictEqual({});
  })
})

describe('testing openAIFilter', () => {
  test('testing openAI filtering', async () => {
    const productId = '1234';
    let inputReviews: ReviewComment[] = [];
    inputReviews = [
      {
        text: 'This laptop is great for gaming!',
        id: '1',
        language: 'en'
      },
      {
        text: 'I really like the battery life of this laptop.',
        id: '2',
        language: 'en'
      },
      {
        text: 'Customer service was awful!.',
        id: '3',
        language: 'en'
      }, // Irrelevant review
    ];

    const template = `Given the following array of "reviews", return a JSON object where each "review" is either:
    - Left the same if all sentences express a sentiment towards the ${productId} laptop and/or its components.
    - Stripped of sentences that do not provide an opinion on the ${productId} laptop and/or its components.
    - Removed from the array if none of the sentences express an opinion on the ${productId} laptop and/or its components.

    Reviews:
    ${JSON.stringify(inputReviews, null, 2)}`;

    // Mock the OpenAI API response
    const mockCompletionResponse = {
      choices: [
        {
          message: {
            content: JSON.stringify({
              reviews: [
                {
                  text: 'This laptop is great for gaming!',
                  id: '1',
                  language: 'en'
                },
                {
                  text: 'I really like the battery life of this laptop.',
                  id: '2',
                  language: 'en'
                },
              ],
            }),
          },
        },
      ],
    };

    const fakeChatGPT: any = {
      chat: {
        completions: {
          create: jest.fn(),
        },
      },
    };

    mockedOpenAIClient.mockImplementationOnce(() => fakeChatGPT as any);
    fakeChatGPT.chat.completions.create.mockResolvedValue(mockCompletionResponse);

    // Call the function with the mocked client
    const filteredReviews = await ReviewService.openAIFilter(inputReviews, fakeChatGPT, productId);
    // Assert the filtered reviews
    expect(fakeChatGPT.chat.completions.create).toHaveBeenCalledWith({
      model: "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content: "You are a precise text analyzer that extracts only opinions about a product.",
        },
        {
          role: "user",
          content: template,
        },
      ],
      response_format: { type: "json_object" },
    });
    expect(filteredReviews).toHaveLength(2); // Should only have the 2 relevant reviews
    expect(filteredReviews[0].text).toBe('This laptop is great for gaming!');
    expect(filteredReviews[1].text).toBe('I really like the battery life of this laptop.');
  });

  test('testing openAI filtering with no irrelevant reviews', async () => {
    const productId = '1234';
    let inputReviews: ReviewComment[] = [];
    inputReviews = [
      {
        text: 'This laptop is great for gaming!',
        id: '1',
        language: 'en'
      },
      {
        text: 'I really like the battery life of this laptop.',
        id: '2',
        language: 'en'
      },
      {
        text: 'The battery life is top notch!.',
        id: '3',
        language: 'en'
      },
    ];

    const template = `Given the following array of "reviews", return a JSON object where each "review" is either:
    - Left the same if all sentences express a sentiment towards the ${productId} laptop and/or its components.
    - Stripped of sentences that do not provide an opinion on the ${productId} laptop and/or its components.
    - Removed from the array if none of the sentences express an opinion on the ${productId} laptop and/or its components.

    Reviews:
    ${JSON.stringify(inputReviews, null, 2)}`;

    // Mock the OpenAI API response
    const mockCompletionResponse = {
      choices: [
        {
          message: {
            content: JSON.stringify({
              reviews: [
                {
                  text: 'This laptop is great for gaming!',
                  id: '1',
                  language: 'en'
                },
                {
                  text: 'I really like the battery life of this laptop.',
                  id: '2',
                  language: 'en'
                },
                {
                  text: 'The battery life is top notch!',
                  id: '3',
                  language: 'en'
                },
              ],
            }),
          },
        },
      ],
    };

    const fakeChatGPT: any = {
      chat: {
        completions: {
          create: jest.fn(),
        },
      },
    };

    mockedOpenAIClient.mockImplementationOnce(() => fakeChatGPT as any);
    fakeChatGPT.chat.completions.create.mockResolvedValue(mockCompletionResponse);

    // Call the function with the mocked client
    const filteredReviews = await ReviewService.openAIFilter(inputReviews, fakeChatGPT, productId);
    // Assert the filtered reviews
    expect(fakeChatGPT.chat.completions.create).toHaveBeenCalledWith({
      model: "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content: "You are a precise text analyzer that extracts only opinions about a product.",
        },
        {
          role: "user",
          content: template,
        },
      ],
      response_format: { type: "json_object" },
    });
    expect(filteredReviews).toHaveLength(3); // Should only have the 3 relevant reviews
    expect(filteredReviews[0].text).toBe('This laptop is great for gaming!');
    expect(filteredReviews[1].text).toBe('I really like the battery life of this laptop.');
    expect(filteredReviews[2].text).toBe('The battery life is top notch!');
  });

  test('testing openAI filtering with no relevant reviews', async () => {
    const productId = '1234';
    let inputReviews: ReviewComment[] = [];
    inputReviews = [
      {
        text: 'Delivery was too long',
        id: '1',
        language: 'en'
      },
      {
        text: 'Customer support was very rude',
        id: '2',
        language: 'en'
      },
      {
        text: 'I hate leaving reviews!',
        id: '3',
        language: 'en'
      },
    ];

    const template = `Given the following array of "reviews", return a JSON object where each "review" is either:
    - Left the same if all sentences express a sentiment towards the ${productId} laptop and/or its components.
    - Stripped of sentences that do not provide an opinion on the ${productId} laptop and/or its components.
    - Removed from the array if none of the sentences express an opinion on the ${productId} laptop and/or its components.

    Reviews:
    ${JSON.stringify(inputReviews, null, 2)}`;

    // Mock the OpenAI API response
    const mockCompletionResponse = {
      choices: [
        {
          message: {
            content: JSON.stringify({
              reviews: [],
            }),
          },
        },
      ],
    };

    const fakeChatGPT: any = {
      chat: {
        completions: {
          create: jest.fn(),
        },
      },
    };

    mockedOpenAIClient.mockImplementationOnce(() => fakeChatGPT as any);
    fakeChatGPT.chat.completions.create.mockResolvedValue(mockCompletionResponse);

    // Call the function with the mocked client
    const filteredReviews = await ReviewService.openAIFilter(inputReviews, fakeChatGPT, productId);
    // Assert the filtered reviews
    expect(fakeChatGPT.chat.completions.create).toHaveBeenCalledWith({
      model: "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content: "You are a precise text analyzer that extracts only opinions about a product.",
        },
        {
          role: "user",
          content: template,
        },
      ],
      response_format: { type: "json_object" },
    });
    expect(filteredReviews).toHaveLength(0); // Should have no relevant reviews
  });
});