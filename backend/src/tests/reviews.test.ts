import { ReviewService } from '@src/services/reviews';
import { TextAnalyticsClient} from "@azure/ai-text-analytics";

jest.mock('@azure/ai-text-analytics');
const mockedTextAnalyticsClient = TextAnalyticsClient as jest.MockedClass<typeof TextAnalyticsClient>;

describe('testing getComments', () => {
    test('testing call with precision 16 5690 laptop', async () => {
        const productId = 'precision-16-5690-laptop';
        const size = 25;
        const pages = 3;

        
        const comments = await ReviewService.getComments(size, pages, productId);

        expect(comments.length).toBe(100);
        expect(comments).toEqual([
            {
              text: 'Love the speed of the Precision & how it works with the other Microsoft products',
              id: '0',
              language: 'en'
            },
            {
              text: "This laptop is a powerhouse! It's speedy, doesn't overheat, handles my copious number of open tabs, and the Copilot key really comes in handy.",
              id: '1',
              language: 'en'
            },
            {
              text: 'I am a software engineer, and I wanted a powerful machine that could perform a variety of heavy, long-term workloads. I am not disappointed; this is one of the fastest computers I have ever used.\n' +
                '\n' +
                'I am also happy to report that the Linux version of this laptop is working perfectly well, including with external monitors and Bluetooth accessories.',
              id: '2',
              language: 'en'
            },
            {
              text: "I've only had it for a few days - so far it's great, replacing a excellent DELL laptop that I had for 7 years",
              id: '3',
              language: 'en'
            },
            {
              text: "This machine seem to perform well with all of the work load that I have thrown at it surprisingly and Dell's Drivers support is AMAZING!",
              id: '4',
              language: 'en'
            },
            {
              text: "I've tested this machine for a month, and it has never had an issue keeping up of the demands of an IT Professional. We're moving to leverage them for our Dev teams and support teams that code moving forward.",
              id: '5',
              language: 'en'
            },
            {
              text: 'This high end 16 inch 4k touch is a great size. It proves its capabilities with excellent sound and connectivity. I use a dell dock to expand its connectivity. The weight is welcome and reassures this laptop is built like a luxury car. Dell has its own drivers tuneup software which makes firmware and driver updates seamless. The keyboard is gentle and quiet. Videography encompasses both photography and graphic arts and this build handles anything i desire to accomplish.',
              id: '6',
              language: 'en'
            },
            {
              text: 'The lesser model, Mobile Precision 3591, has a 10-key.  This one does not.',
              id: '7',
              language: 'en'
            },
            {
              text: 'We chose this unit and configuration specifically to build, train and test ML models. The RTX5000 GPU performs better than expected with training, and having the i9 Ultra allows us to test user experience with pre-trained models. Having 16GB of VRAM on the RTX also allows us to use larger models that we would ordinarily distribute to desktop users.',
              id: '8',
              language: 'en'
            },
            {
              text: 'The ligth weight, back lit keyboards, and charging via the WD19DCS docking station are great features.  I would recommend the addition of a numeric keypad and at least one addition USBC port.  An ethernet port would also be handy but not necessarily needed given wireless networking and networking via the WD19DCS docking station.',
              id: '9',
              language: 'en'
            },
            {
              text: 'Intel processsor is fast, responses well. Opens Adobes design & photo editing software with ease. Not too heavy to carry while traveling. Display is awesome to look at. Overall a great laptop!',
              id: '10',
              language: 'en'
            },
            {
              text: "It's still early, but the look and feel of it are great and the basic functionality of the keyboard, webcam and all that is quite nice. My only complaint is that it doesn't have a single USB-A port.",
              id: '11',
              language: 'en'
            },
            {
              text: 'I have been using this for a couple of weeks not and it has worked amazingly.  The laptop monitor is clear and crisp. It has been a pleasure to have.  The hardware configuration is perfect for my use case.',
              id: '12',
              language: 'en'
            },
            {
              text: 'It is very bulky and heavy.  As expensive as this was (over $7K), it takes a long time to boot.  Mac is much, much faster and sleeker.  Also, the battery drains fast, even for a larger battery option.  \n' +
                '\n' +
                'Mistake',
              id: '13',
              language: 'en'
            },
            {
              text: "I'm loving my new 5690 workstation. It's lightweight for easy travel, quiet when I'm working on most tasks, and powerful enough that I can play the latest games on my workstation when I'm done for the day.",
              id: '14',
              language: 'en'
            },
            {
              text: 'i have purchased at least 10 servers and 30 computer workstations from Dell over the last 30 years, but support has been lacking and the customer service is nil compared to earlier years.\n' +
                '\n' +
                'I am very disappointed in my last few communications with Dell.',
              id: '15',
              language: 'en'
            },
            {
              text: 'Specs were adequate off-the-shelf without any customization although making an available extra 16GB of RAM would have made it perfect. Very fast. Will do well for most tasks not requiring heavy duty processing. Separate NVIDIA GPU board is a plus. Including a USB C to USB 3 adapter was a thoughtful touch. \n' +
                '\n' +
                'Great if needed in a hurry. Zero build time so I had it within three days. \n' +
                '\n' +
                "Don't throw out the box it comes in because vital info such as the MAC address needed to access a network and set up the machine is printed on the box. I didn't see it on the computer itself.",
              id: '16',
              language: 'en'
            },
            {
              text: 'Yes the product is a bit heavy and it might seem bulky, but this product has power for developing or even gaming...and the graphics are amazing. I wish the lid opened easier but most Power Users will be leaving lid open all the time anyway. :)',
              id: '17',
              language: 'en'
            },
            {
              text: 'This is a great unit, well built and feels good on your lap. Great performance as well.',
              id: '18',
              language: 'en'
            },
            {
              text: 'My new Dell laptop is now my only computer, replacing both my desktop and my old laptop. I am retired, so my use is personal communication, spreadsheets and genealogy. Responsiveness and speed are greatly appreciated.',
              id: '19',
              language: 'en'
            },
            {
              text: 'I really enjoyed working with this laptop. The sleek features and nice screen give off a very clean look. The 32gb of Ram made running known memory hungry programs easy. My main complaint is that even though the aluminum chassis is nice, it does make the laptop fairly heavy and weighed down any bags I used to bring with me.',
              id: '20',
              language: 'en'
            },
            {
              text: "This laptop offers an excellent tactile experience with its soft rubber-coated keyboard and hand rests, making it comfortable for extended use. The keys feel solid, providing a satisfying typing experience, and the processor is a powerhouse capable of handling any task, from intensive graphic design to multitasking. Overall, it's a fantastic choice for both professional and personal use, especially for anyone needing a graphics-heavy workhorse. Highly recommended!",
              id: '21',
              language: 'en'
            },
            {
              text: 'Dell keeps jacking up their prices and making the laptops worse and worse.  Bluetooth issues, heat issues, static freeze ups and more.  2025 will definitely be the year we try and find something else to make up our fleet of laptops.',
              id: '22',
              language: 'en'
            },
            {
              text: "The Dell Precision 5690 Workstation - AI Ready (with Intel Core Ultra i7, 4090 GPU, and 32GB RAM) is a powerhouse for AI tasks.  It handles complex algorithms with incredible speed and smoothness, making my workflow significantly more efficient. However, I was surprised by how loud the fans get, even during simple tasks like using Microsoft Word.  Additionally, I've experienced occasional stuttering and brief freezes when running moderately demanding applications, which is concerning for a machine at this price point. Despite these drawbacks, this workstation's raw power and AI capabilities are undeniable.",
              id: '23',
              language: 'en'
            },
            {
              text: "In the competitive world of audio production, having the right tools can make all the difference between good and extraordinary work. That's why we're incredibly grateful to Dell Technologies for their generous sponsorship of our Biannual Sonic Dash competition (sonicdash.nyc), providing our grand prize winner with the Dell Precision 5690 laptop – a powerhouse machine worth over $5,000 that's specifically designed for professional creative work.\n" +
                "This isn't just about providing hardware; it's about Dell's commitment to supporting talent in the audio industry. The Precision 5690 represents the kind of professional-grade equipment that many independent creators dream of working with. With its exceptional processing power and audio capabilities, this laptop will enable our winner to take their creative work to the next level, handling complex audio processing tasks with ease.\n" +
                "What makes this sponsorship particularly meaningful is how it aligns with our competition's goal of fostering innovation in audio storytelling. While participants have just 48 hours to create their pieces, the winner will have a tool that can serve them for years to come, opening doors to more ambitious projects and professional opportunities. This isn't just a prize – it's a career-changing resource for someone's profession journey in audio production.\n" +
                "Dell's support, alongside their industry expert Cindy Olivo serving as one of our judges, demonstrates their understanding of what creators need to succeed in today's digital landscape. They're not just providing technology; they're investing in the future of audio storytelling and helping make dreams become reality for talented creators.\n" +
                "This kind of support from industry leaders like Dell is invaluable for audio creators, and we're proud to have them as a partner in our mission to discover and encourage new voices in audio storytelling.",
              id: '24',
              language: 'en'
            },
            {
              text: "This laptop is a powerhouse! It's speedy, doesn't overheat, handles my copious number of open tabs, and the Copilot key really comes in handy.",
              id: '25',
              language: 'en'
            },
            {
              text: 'I am a software engineer, and I wanted a powerful machine that could perform a variety of heavy, long-term workloads. I am not disappointed; this is one of the fastest computers I have ever used.\n' +
                '\n' +
                'I am also happy to report that the Linux version of this laptop is working perfectly well, including with external monitors and Bluetooth accessories.',
              id: '26',
              language: 'en'
            },
            {
              text: "I've only had it for a few days - so far it's great, replacing a excellent DELL laptop that I had for 7 years",
              id: '27',
              language: 'en'
            },
            {
              text: "This machine seem to perform well with all of the work load that I have thrown at it surprisingly and Dell's Drivers support is AMAZING!",
              id: '28',
              language: 'en'
            },
            {
              text: "I've tested this machine for a month, and it has never had an issue keeping up of the demands of an IT Professional. We're moving to leverage them for our Dev teams and support teams that code moving forward.",
              id: '29',
              language: 'en'
            },
            {
              text: 'This high end 16 inch 4k touch is a great size. It proves its capabilities with excellent sound and connectivity. I use a dell dock to expand its connectivity. The weight is welcome and reassures this laptop is built like a luxury car. Dell has its own drivers tuneup software which makes firmware and driver updates seamless. The keyboard is gentle and quiet. Videography encompasses both photography and graphic arts and this build handles anything i desire to accomplish.',
              id: '30',
              language: 'en'
            },
            {
              text: 'The lesser model, Mobile Precision 3591, has a 10-key.  This one does not.',
              id: '31',
              language: 'en'
            },
            {
              text: 'We chose this unit and configuration specifically to build, train and test ML models. The RTX5000 GPU performs better than expected with training, and having the i9 Ultra allows us to test user experience with pre-trained models. Having 16GB of VRAM on the RTX also allows us to use larger models that we would ordinarily distribute to desktop users.',
              id: '32',
              language: 'en'
            },
            {
              text: 'The ligth weight, back lit keyboards, and charging via the WD19DCS docking station are great features.  I would recommend the addition of a numeric keypad and at least one addition USBC port.  An ethernet port would also be handy but not necessarily needed given wireless networking and networking via the WD19DCS docking station.',
              id: '33',
              language: 'en'
            },
            {
              text: 'Intel processsor is fast, responses well. Opens Adobes design & photo editing software with ease. Not too heavy to carry while traveling. Display is awesome to look at. Overall a great laptop!',
              id: '34',
              language: 'en'
            },
            {
              text: "It's still early, but the look and feel of it are great and the basic functionality of the keyboard, webcam and all that is quite nice. My only complaint is that it doesn't have a single USB-A port.",
              id: '35',
              language: 'en'
            },
            {
              text: 'I have been using this for a couple of weeks not and it has worked amazingly.  The laptop monitor is clear and crisp. It has been a pleasure to have.  The hardware configuration is perfect for my use case.',
              id: '36',
              language: 'en'
            },
            {
              text: 'It is very bulky and heavy.  As expensive as this was (over $7K), it takes a long time to boot.  Mac is much, much faster and sleeker.  Also, the battery drains fast, even for a larger battery option.  \n' +
                '\n' +
                'Mistake',
              id: '37',
              language: 'en'
            },
            {
              text: "I'm loving my new 5690 workstation. It's lightweight for easy travel, quiet when I'm working on most tasks, and powerful enough that I can play the latest games on my workstation when I'm done for the day.",
              id: '38',
              language: 'en'
            },
            {
              text: 'i have purchased at least 10 servers and 30 computer workstations from Dell over the last 30 years, but support has been lacking and the customer service is nil compared to earlier years.\n' +
                '\n' +
                'I am very disappointed in my last few communications with Dell.',
              id: '39',
              language: 'en'
            },
            {
              text: 'Specs were adequate off-the-shelf without any customization although making an available extra 16GB of RAM would have made it perfect. Very fast. Will do well for most tasks not requiring heavy duty processing. Separate NVIDIA GPU board is a plus. Including a USB C to USB 3 adapter was a thoughtful touch. \n' +
                '\n' +
                'Great if needed in a hurry. Zero build time so I had it within three days. \n' +
                '\n' +
                "Don't throw out the box it comes in because vital info such as the MAC address needed to access a network and set up the machine is printed on the box. I didn't see it on the computer itself.",
              id: '40',
              language: 'en'
            },
            {
              text: 'Yes the product is a bit heavy and it might seem bulky, but this product has power for developing or even gaming...and the graphics are amazing. I wish the lid opened easier but most Power Users will be leaving lid open all the time anyway. :)',
              id: '41',
              language: 'en'
            },
            {
              text: 'This is a great unit, well built and feels good on your lap. Great performance as well.',
              id: '42',
              language: 'en'
            },
            {
              text: 'My new Dell laptop is now my only computer, replacing both my desktop and my old laptop. I am retired, so my use is personal communication, spreadsheets and genealogy. Responsiveness and speed are greatly appreciated.',
              id: '43',
              language: 'en'
            },
            {
              text: 'I really enjoyed working with this laptop. The sleek features and nice screen give off a very clean look. The 32gb of Ram made running known memory hungry programs easy. My main complaint is that even though the aluminum chassis is nice, it does make the laptop fairly heavy and weighed down any bags I used to bring with me.',
              id: '44',
              language: 'en'
            },
            {
              text: "This laptop offers an excellent tactile experience with its soft rubber-coated keyboard and hand rests, making it comfortable for extended use. The keys feel solid, providing a satisfying typing experience, and the processor is a powerhouse capable of handling any task, from intensive graphic design to multitasking. Overall, it's a fantastic choice for both professional and personal use, especially for anyone needing a graphics-heavy workhorse. Highly recommended!",
              id: '45',
              language: 'en'
            },
            {
              text: 'Dell keeps jacking up their prices and making the laptops worse and worse.  Bluetooth issues, heat issues, static freeze ups and more.  2025 will definitely be the year we try and find something else to make up our fleet of laptops.',
              id: '46',
              language: 'en'
            },
            {
              text: "The Dell Precision 5690 Workstation - AI Ready (with Intel Core Ultra i7, 4090 GPU, and 32GB RAM) is a powerhouse for AI tasks.  It handles complex algorithms with incredible speed and smoothness, making my workflow significantly more efficient. However, I was surprised by how loud the fans get, even during simple tasks like using Microsoft Word.  Additionally, I've experienced occasional stuttering and brief freezes when running moderately demanding applications, which is concerning for a machine at this price point. Despite these drawbacks, this workstation's raw power and AI capabilities are undeniable.",
              id: '47',
              language: 'en'
            },
            {
              text: "In the competitive world of audio production, having the right tools can make all the difference between good and extraordinary work. That's why we're incredibly grateful to Dell Technologies for their generous sponsorship of our Biannual Sonic Dash competition (sonicdash.nyc), providing our grand prize winner with the Dell Precision 5690 laptop – a powerhouse machine worth over $5,000 that's specifically designed for professional creative work.\n" +
                "This isn't just about providing hardware; it's about Dell's commitment to supporting talent in the audio industry. The Precision 5690 represents the kind of professional-grade equipment that many independent creators dream of working with. With its exceptional processing power and audio capabilities, this laptop will enable our winner to take their creative work to the next level, handling complex audio processing tasks with ease.\n" +
                "What makes this sponsorship particularly meaningful is how it aligns with our competition's goal of fostering innovation in audio storytelling. While participants have just 48 hours to create their pieces, the winner will have a tool that can serve them for years to come, opening doors to more ambitious projects and professional opportunities. This isn't just a prize – it's a career-changing resource for someone's profession journey in audio production.\n" +
                "Dell's support, alongside their industry expert Cindy Olivo serving as one of our judges, demonstrates their understanding of what creators need to succeed in today's digital landscape. They're not just providing technology; they're investing in the future of audio storytelling and helping make dreams become reality for talented creators.\n" +
                "This kind of support from industry leaders like Dell is invaluable for audio creators, and we're proud to have them as a partner in our mission to discover and encourage new voices in audio storytelling.",
              id: '48',
              language: 'en'
            },
            {
              text: 'Awesome product and easy set up.',
              id: '49',
              language: 'en'
            },
            {
              text: 'I am a software engineer, and I wanted a powerful machine that could perform a variety of heavy, long-term workloads. I am not disappointed; this is one of the fastest computers I have ever used.\n' +
                '\n' +
                'I am also happy to report that the Linux version of this laptop is working perfectly well, including with external monitors and Bluetooth accessories.',
              id: '50',
              language: 'en'
            },
            {
              text: "I've only had it for a few days - so far it's great, replacing a excellent DELL laptop that I had for 7 years",
              id: '51',
              language: 'en'
            },
            {
              text: "This machine seem to perform well with all of the work load that I have thrown at it surprisingly and Dell's Drivers support is AMAZING!",
              id: '52',
              language: 'en'
            },
            {
              text: "I've tested this machine for a month, and it has never had an issue keeping up of the demands of an IT Professional. We're moving to leverage them for our Dev teams and support teams that code moving forward.",
              id: '53',
              language: 'en'
            },
            {
              text: 'This high end 16 inch 4k touch is a great size. It proves its capabilities with excellent sound and connectivity. I use a dell dock to expand its connectivity. The weight is welcome and reassures this laptop is built like a luxury car. Dell has its own drivers tuneup software which makes firmware and driver updates seamless. The keyboard is gentle and quiet. Videography encompasses both photography and graphic arts and this build handles anything i desire to accomplish.',
              id: '54',
              language: 'en'
            },
            {
              text: 'The lesser model, Mobile Precision 3591, has a 10-key.  This one does not.',
              id: '55',
              language: 'en'
            },
            {
              text: 'We chose this unit and configuration specifically to build, train and test ML models. The RTX5000 GPU performs better than expected with training, and having the i9 Ultra allows us to test user experience with pre-trained models. Having 16GB of VRAM on the RTX also allows us to use larger models that we would ordinarily distribute to desktop users.',
              id: '56',
              language: 'en'
            },
            {
              text: 'The ligth weight, back lit keyboards, and charging via the WD19DCS docking station are great features.  I would recommend the addition of a numeric keypad and at least one addition USBC port.  An ethernet port would also be handy but not necessarily needed given wireless networking and networking via the WD19DCS docking station.',
              id: '57',
              language: 'en'
            },
            {
              text: 'Intel processsor is fast, responses well. Opens Adobes design & photo editing software with ease. Not too heavy to carry while traveling. Display is awesome to look at. Overall a great laptop!',
              id: '58',
              language: 'en'
            },
            {
              text: "It's still early, but the look and feel of it are great and the basic functionality of the keyboard, webcam and all that is quite nice. My only complaint is that it doesn't have a single USB-A port.",
              id: '59',
              language: 'en'
            },
            {
              text: 'I have been using this for a couple of weeks not and it has worked amazingly.  The laptop monitor is clear and crisp. It has been a pleasure to have.  The hardware configuration is perfect for my use case.',
              id: '60',
              language: 'en'
            },
            {
              text: 'It is very bulky and heavy.  As expensive as this was (over $7K), it takes a long time to boot.  Mac is much, much faster and sleeker.  Also, the battery drains fast, even for a larger battery option.  \n' +
                '\n' +
                'Mistake',
              id: '61',
              language: 'en'
            },
            {
              text: "I'm loving my new 5690 workstation. It's lightweight for easy travel, quiet when I'm working on most tasks, and powerful enough that I can play the latest games on my workstation when I'm done for the day.",
              id: '62',
              language: 'en'
            },
            {
              text: 'i have purchased at least 10 servers and 30 computer workstations from Dell over the last 30 years, but support has been lacking and the customer service is nil compared to earlier years.\n' +
                '\n' +
                'I am very disappointed in my last few communications with Dell.',
              id: '63',
              language: 'en'
            },
            {
              text: 'Specs were adequate off-the-shelf without any customization although making an available extra 16GB of RAM would have made it perfect. Very fast. Will do well for most tasks not requiring heavy duty processing. Separate NVIDIA GPU board is a plus. Including a USB C to USB 3 adapter was a thoughtful touch. \n' +
                '\n' +
                'Great if needed in a hurry. Zero build time so I had it within three days. \n' +
                '\n' +
                "Don't throw out the box it comes in because vital info such as the MAC address needed to access a network and set up the machine is printed on the box. I didn't see it on the computer itself.",
              id: '64',
              language: 'en'
            },
            {
              text: 'Yes the product is a bit heavy and it might seem bulky, but this product has power for developing or even gaming...and the graphics are amazing. I wish the lid opened easier but most Power Users will be leaving lid open all the time anyway. :)',
              id: '65',
              language: 'en'
            },
            {
              text: 'This is a great unit, well built and feels good on your lap. Great performance as well.',
              id: '66',
              language: 'en'
            },
            {
              text: 'My new Dell laptop is now my only computer, replacing both my desktop and my old laptop. I am retired, so my use is personal communication, spreadsheets and genealogy. Responsiveness and speed are greatly appreciated.',
              id: '67',
              language: 'en'
            },
            {
              text: 'I really enjoyed working with this laptop. The sleek features and nice screen give off a very clean look. The 32gb of Ram made running known memory hungry programs easy. My main complaint is that even though the aluminum chassis is nice, it does make the laptop fairly heavy and weighed down any bags I used to bring with me.',
              id: '68',
              language: 'en'
            },
            {
              text: "This laptop offers an excellent tactile experience with its soft rubber-coated keyboard and hand rests, making it comfortable for extended use. The keys feel solid, providing a satisfying typing experience, and the processor is a powerhouse capable of handling any task, from intensive graphic design to multitasking. Overall, it's a fantastic choice for both professional and personal use, especially for anyone needing a graphics-heavy workhorse. Highly recommended!",
              id: '69',
              language: 'en'
            },
            {
              text: 'Dell keeps jacking up their prices and making the laptops worse and worse.  Bluetooth issues, heat issues, static freeze ups and more.  2025 will definitely be the year we try and find something else to make up our fleet of laptops.',
              id: '70',
              language: 'en'
            },
            {
              text: "The Dell Precision 5690 Workstation - AI Ready (with Intel Core Ultra i7, 4090 GPU, and 32GB RAM) is a powerhouse for AI tasks.  It handles complex algorithms with incredible speed and smoothness, making my workflow significantly more efficient. However, I was surprised by how loud the fans get, even during simple tasks like using Microsoft Word.  Additionally, I've experienced occasional stuttering and brief freezes when running moderately demanding applications, which is concerning for a machine at this price point. Despite these drawbacks, this workstation's raw power and AI capabilities are undeniable.",
              id: '71',
              language: 'en'
            },
            {
              text: "In the competitive world of audio production, having the right tools can make all the difference between good and extraordinary work. That's why we're incredibly grateful to Dell Technologies for their generous sponsorship of our Biannual Sonic Dash competition (sonicdash.nyc), providing our grand prize winner with the Dell Precision 5690 laptop – a powerhouse machine worth over $5,000 that's specifically designed for professional creative work.\n" +
                "This isn't just about providing hardware; it's about Dell's commitment to supporting talent in the audio industry. The Precision 5690 represents the kind of professional-grade equipment that many independent creators dream of working with. With its exceptional processing power and audio capabilities, this laptop will enable our winner to take their creative work to the next level, handling complex audio processing tasks with ease.\n" +
                "What makes this sponsorship particularly meaningful is how it aligns with our competition's goal of fostering innovation in audio storytelling. While participants have just 48 hours to create their pieces, the winner will have a tool that can serve them for years to come, opening doors to more ambitious projects and professional opportunities. This isn't just a prize – it's a career-changing resource for someone's profession journey in audio production.\n" +
                "Dell's support, alongside their industry expert Cindy Olivo serving as one of our judges, demonstrates their understanding of what creators need to succeed in today's digital landscape. They're not just providing technology; they're investing in the future of audio storytelling and helping make dreams become reality for talented creators.\n" +
                "This kind of support from industry leaders like Dell is invaluable for audio creators, and we're proud to have them as a partner in our mission to discover and encourage new voices in audio storytelling.",
              id: '72',
              language: 'en'
            },
            {
              text: 'Awesome product and easy set up.',
              id: '73',
              language: 'en'
            },
            {
              text: 'We use this for development, AI model testing and business use. It also does 4k AV projection mapping work with touch designer. The GPU is excellent for the size/price and heat envelope.',
              id: '74',
              language: 'en'
            },
            {
              text: "I've only had it for a few days - so far it's great, replacing a excellent DELL laptop that I had for 7 years",
              id: '75',
              language: 'en'
            },
            {
              text: "This machine seem to perform well with all of the work load that I have thrown at it surprisingly and Dell's Drivers support is AMAZING!",
              id: '76',
              language: 'en'
            },
            {
              text: "I've tested this machine for a month, and it has never had an issue keeping up of the demands of an IT Professional. We're moving to leverage them for our Dev teams and support teams that code moving forward.",
              id: '77',
              language: 'en'
            },
            {
              text: 'This high end 16 inch 4k touch is a great size. It proves its capabilities with excellent sound and connectivity. I use a dell dock to expand its connectivity. The weight is welcome and reassures this laptop is built like a luxury car. Dell has its own drivers tuneup software which makes firmware and driver updates seamless. The keyboard is gentle and quiet. Videography encompasses both photography and graphic arts and this build handles anything i desire to accomplish.',
              id: '78',
              language: 'en'
            },
            {
              text: 'The lesser model, Mobile Precision 3591, has a 10-key.  This one does not.',
              id: '79',
              language: 'en'
            },
            {
              text: 'We chose this unit and configuration specifically to build, train and test ML models. The RTX5000 GPU performs better than expected with training, and having the i9 Ultra allows us to test user experience with pre-trained models. Having 16GB of VRAM on the RTX also allows us to use larger models that we would ordinarily distribute to desktop users.',
              id: '80',
              language: 'en'
            },
            {
              text: 'The ligth weight, back lit keyboards, and charging via the WD19DCS docking station are great features.  I would recommend the addition of a numeric keypad and at least one addition USBC port.  An ethernet port would also be handy but not necessarily needed given wireless networking and networking via the WD19DCS docking station.',
              id: '81',
              language: 'en'
            },
            {
              text: 'Intel processsor is fast, responses well. Opens Adobes design & photo editing software with ease. Not too heavy to carry while traveling. Display is awesome to look at. Overall a great laptop!',
              id: '82',
              language: 'en'
            },
            {
              text: "It's still early, but the look and feel of it are great and the basic functionality of the keyboard, webcam and all that is quite nice. My only complaint is that it doesn't have a single USB-A port.",
              id: '83',
              language: 'en'
            },
            {
              text: 'I have been using this for a couple of weeks not and it has worked amazingly.  The laptop monitor is clear and crisp. It has been a pleasure to have.  The hardware configuration is perfect for my use case.',
              id: '84',
              language: 'en'
            },
            {
              text: 'It is very bulky and heavy.  As expensive as this was (over $7K), it takes a long time to boot.  Mac is much, much faster and sleeker.  Also, the battery drains fast, even for a larger battery option.  \n' +
                '\n' +
                'Mistake',
              id: '85',
              language: 'en'
            },
            {
              text: "I'm loving my new 5690 workstation. It's lightweight for easy travel, quiet when I'm working on most tasks, and powerful enough that I can play the latest games on my workstation when I'm done for the day.",
              id: '86',
              language: 'en'
            },
            {
              text: 'i have purchased at least 10 servers and 30 computer workstations from Dell over the last 30 years, but support has been lacking and the customer service is nil compared to earlier years.\n' +
                '\n' +
                'I am very disappointed in my last few communications with Dell.',
              id: '87',
              language: 'en'
            },
            {
              text: 'Specs were adequate off-the-shelf without any customization although making an available extra 16GB of RAM would have made it perfect. Very fast. Will do well for most tasks not requiring heavy duty processing. Separate NVIDIA GPU board is a plus. Including a USB C to USB 3 adapter was a thoughtful touch. \n' +
                '\n' +
                'Great if needed in a hurry. Zero build time so I had it within three days. \n' +
                '\n' +
                "Don't throw out the box it comes in because vital info such as the MAC address needed to access a network and set up the machine is printed on the box. I didn't see it on the computer itself.",
              id: '88',
              language: 'en'
            },
            {
              text: 'Yes the product is a bit heavy and it might seem bulky, but this product has power for developing or even gaming...and the graphics are amazing. I wish the lid opened easier but most Power Users will be leaving lid open all the time anyway. :)',
              id: '89',
              language: 'en'
            },
            {
              text: 'This is a great unit, well built and feels good on your lap. Great performance as well.',
              id: '90',
              language: 'en'
            },
            {
              text: 'My new Dell laptop is now my only computer, replacing both my desktop and my old laptop. I am retired, so my use is personal communication, spreadsheets and genealogy. Responsiveness and speed are greatly appreciated.',
              id: '91',
              language: 'en'
            },
            {
              text: 'I really enjoyed working with this laptop. The sleek features and nice screen give off a very clean look. The 32gb of Ram made running known memory hungry programs easy. My main complaint is that even though the aluminum chassis is nice, it does make the laptop fairly heavy and weighed down any bags I used to bring with me.',
              id: '92',
              language: 'en'
            },
            {
              text: "This laptop offers an excellent tactile experience with its soft rubber-coated keyboard and hand rests, making it comfortable for extended use. The keys feel solid, providing a satisfying typing experience, and the processor is a powerhouse capable of handling any task, from intensive graphic design to multitasking. Overall, it's a fantastic choice for both professional and personal use, especially for anyone needing a graphics-heavy workhorse. Highly recommended!",
              id: '93',
              language: 'en'
            },
            {
              text: 'Dell keeps jacking up their prices and making the laptops worse and worse.  Bluetooth issues, heat issues, static freeze ups and more.  2025 will definitely be the year we try and find something else to make up our fleet of laptops.',
              id: '94',
              language: 'en'
            },
            {
              text: "The Dell Precision 5690 Workstation - AI Ready (with Intel Core Ultra i7, 4090 GPU, and 32GB RAM) is a powerhouse for AI tasks.  It handles complex algorithms with incredible speed and smoothness, making my workflow significantly more efficient. However, I was surprised by how loud the fans get, even during simple tasks like using Microsoft Word.  Additionally, I've experienced occasional stuttering and brief freezes when running moderately demanding applications, which is concerning for a machine at this price point. Despite these drawbacks, this workstation's raw power and AI capabilities are undeniable.",
              id: '95',
              language: 'en'
            },
            {
              text: "In the competitive world of audio production, having the right tools can make all the difference between good and extraordinary work. That's why we're incredibly grateful to Dell Technologies for their generous sponsorship of our Biannual Sonic Dash competition (sonicdash.nyc), providing our grand prize winner with the Dell Precision 5690 laptop – a powerhouse machine worth over $5,000 that's specifically designed for professional creative work.\n" +
                "This isn't just about providing hardware; it's about Dell's commitment to supporting talent in the audio industry. The Precision 5690 represents the kind of professional-grade equipment that many independent creators dream of working with. With its exceptional processing power and audio capabilities, this laptop will enable our winner to take their creative work to the next level, handling complex audio processing tasks with ease.\n" +
                "What makes this sponsorship particularly meaningful is how it aligns with our competition's goal of fostering innovation in audio storytelling. While participants have just 48 hours to create their pieces, the winner will have a tool that can serve them for years to come, opening doors to more ambitious projects and professional opportunities. This isn't just a prize – it's a career-changing resource for someone's profession journey in audio production.\n" +
                "Dell's support, alongside their industry expert Cindy Olivo serving as one of our judges, demonstrates their understanding of what creators need to succeed in today's digital landscape. They're not just providing technology; they're investing in the future of audio storytelling and helping make dreams become reality for talented creators.\n" +
                "This kind of support from industry leaders like Dell is invaluable for audio creators, and we're proud to have them as a partner in our mission to discover and encourage new voices in audio storytelling.",
              id: '96',
              language: 'en'
            },
            {
              text: 'Awesome product and easy set up.',
              id: '97',
              language: 'en'
            },
            {
              text: 'We use this for development, AI model testing and business use. It also does 4k AV projection mapping work with touch designer. The GPU is excellent for the size/price and heat envelope.',
              id: '98',
              language: 'en'
            },
            {
              text: 'Within days of receiving this laptop, the motherboard went out.  A tech was ordered onsite to replace it.  After waiting days for the tech (part was on back order) I asked to return and replace the machine.  Sure….as long as I pay a 15% restocking fee!  So, either I pay hundreds to return a defective one get a new, working laptop or I keep a soon to be refurbished laptop for which I paid full price.  No way to treat a good customer, Dell.',
              id: '99',
              language: 'en'
            }
          ]);
    })

    test('testing call with latitude 15 5550 laptop', async () => {
        const productId = 'latitude-15-5550-laptop';
        const size = 25;
        const pages = 3;

        
        const comments = await ReviewService.getComments(size, pages, productId);

        expect(comments.length).toBe(100);
        expect(comments).toEqual([
          {
            text: "I have constantly relied on Dell's product for my business. Dell laptops are heavy duty, customer support and service are experienced and prompt.\n" +
              'Viva Dell',
            id: '0',
            language: 'en'
          },
          {
            text: 'We use this laptop during business hours.  It performs as expected, pretty fast with having multiple applications open but the battery life is only 3-6 hours depending on the task.  Being a new computer I would expect the batter life to last for at least 8+ hours.  I unplug it at night and put in my work bag (sleep mode) and before I get to the office the next morning, the battery is dead.  other than the battery life, the computer is pretty fast and efficient.',
            id: '1',
            language: 'en'
          },
          { text: 'my everything', id: '2', language: 'en' },
          { text: 'Loving it so far.', id: '3', language: 'en' },
          {
            text: "User-friendly, lightweight, built in lit keyboard nice touch. Multiple side usb outlet to connect accessories. I'm still learning to explore more",
            id: '4',
            language: 'en'
          },
          {
            text: 'Purchased for a client, handles her workflow brilliantly and should easily last her four or five years before her next upgrade',
            id: '5',
            language: 'en'
          },
          {
            text: 'I am very happy with my Latitude 5550. The only thing was the delivery: it was scheduled on Feb 12 2025 but was delivered ONE WEEK later. I subscribed to receive delivery alerts but did not get anything. When following the tracking number, I learned that the delivery was posponed.\n' +
              'Dell should check its communication system and do business with a better delivering company.',
            id: '6',
            language: 'en'
          },
          {
            text: 'I purchased this to replace a Latitude purchased in 2020, mainly because I needed 1Tb of on board storage.  Working great so far!',
            id: '7',
            language: 'en'
          },
          {
            text: "It's a great laptop for work, it runs fast and I have not had any issues.",
            id: '8',
            language: 'en'
          },
          {
            text: 'This laptop is thin enough to carry, yet large enough to not have to squint to see the screen.',
            id: '9',
            language: 'en'
          },
          {
            text: 'I always struggle to make contact with Dell account managers to purchase dell laptops globally - AUS is a little better. US probably the worst and my UK account manager, with whom I make most of my purchases appears to have no control over this.',
            id: '10',
            language: 'en'
          },
          {
            text: 'very fast, I use this for my accounting business',
            id: '11',
            language: 'en'
          },
          {
            text: 'If you have your webcam on at night when it is dark in the room and you move away from the camera, the camera will not be able to detect the light from your face so the camera will shut down.',
            id: '12',
            language: 'en'
          },
          {
            text: 'It is my main home computer. It is fast and portable,',
            id: '13',
            language: 'en'
          },
          {
            text: 'I use this product for work. I have been very pleased.',
            id: '14',
            language: 'en'
          },
          {
            text: "This item was defective and sucked 20+ hours of my life that I will never get back. After extensive troubleshooting on my own (and I'm no rookie to laptops or Dells) and extensive technical support, it appears I got a lemon. My HDMI port on the side worked erratically, meaning sometimes my external monitor would be detected, and other times it would not. I'd shut my computer to sleep, wake back up, and settings would be changed. Incredibly frustrating. Plugged my old laptop back in and was never so happy to box something up and send it back!",
            id: '15',
            language: 'en'
          },
          {
            text: 'I have been using Dell laptops since 2006, when I started my consulting business. The single most important feature to me is product reliability; the second one is support, and Dell always meets those two needs for me.',
            id: '16',
            language: 'en'
          },
          {
            text: 'DO NOT BUY this laptop as it having lots of Performance issues. My laptop HDD, Wifi and Bluetooth Adapter got replaced during repair. Customer server is awful, removed MS Office 365 while returning back from repair as ask me to contact Microsoft which is bizarre.',
            id: '17',
            language: 'en'
          },
          {
            text: 'This is my second Dell and I have had nothing but issues since buying 6 months back. \n' +
              'BIOS issues and then done a software update few months back and my display would not work. Laptop has been slow and buggy from day one. Highly disappointed.',
            id: '18',
            language: 'en'
          },
          {
            text: 'The Latitude model laptops from Dell are always top quality.  The image on the 15" panel is very clear and the keyboard and tracking pad are easy to use.  Great system for any office.',
            id: '19',
            language: 'en'
          },
          {
            text: "I haven't used it that much.  Waiting on some software as I will be using this as my personal laptop. My son recommended it.  Let's hope it turns out to be as good as he claims it to be.",
            id: '20',
            language: 'en'
          },
          { text: 'General & business use.', id: '21', language: 'en' },
          {
            text: 'Very easy to setup in our enviroment.',
            id: '22',
            language: 'en'
          },
          {
            text: 'The only thing is that it needs more USB C connections',
            id: '23',
            language: 'en'
          },
          {
            text: 'good size display, having the keypad is a great ++ for me',
            id: '24',
            language: 'en'
          },
          {
            text: 'We use this laptop during business hours.  It performs as expected, pretty fast with having multiple applications open but the battery life is only 3-6 hours depending on the task.  Being a new computer I would expect the batter life to last for at least 8+ hours.  I unplug it at night and put in my work bag (sleep mode) and before I get to the office the next morning, the battery is dead.  other than the battery life, the computer is pretty fast and efficient.',
            id: '25',
            language: 'en'
          },
          { text: 'my everything', id: '26', language: 'en' },
          { text: 'Loving it so far.', id: '27', language: 'en' },
          {
            text: "User-friendly, lightweight, built in lit keyboard nice touch. Multiple side usb outlet to connect accessories. I'm still learning to explore more",
            id: '28',
            language: 'en'
          },
          {
            text: 'Purchased for a client, handles her workflow brilliantly and should easily last her four or five years before her next upgrade',
            id: '29',
            language: 'en'
          },
          {
            text: 'I am very happy with my Latitude 5550. The only thing was the delivery: it was scheduled on Feb 12 2025 but was delivered ONE WEEK later. I subscribed to receive delivery alerts but did not get anything. When following the tracking number, I learned that the delivery was posponed.\n' +
              'Dell should check its communication system and do business with a better delivering company.',
            id: '30',
            language: 'en'
          },
          {
            text: 'I purchased this to replace a Latitude purchased in 2020, mainly because I needed 1Tb of on board storage.  Working great so far!',
            id: '31',
            language: 'en'
          },
          {
            text: "It's a great laptop for work, it runs fast and I have not had any issues.",
            id: '32',
            language: 'en'
          },
          {
            text: 'This laptop is thin enough to carry, yet large enough to not have to squint to see the screen.',
            id: '33',
            language: 'en'
          },
          {
            text: 'I always struggle to make contact with Dell account managers to purchase dell laptops globally - AUS is a little better. US probably the worst and my UK account manager, with whom I make most of my purchases appears to have no control over this.',
            id: '34',
            language: 'en'
          },
          {
            text: 'very fast, I use this for my accounting business',
            id: '35',
            language: 'en'
          },
          {
            text: 'If you have your webcam on at night when it is dark in the room and you move away from the camera, the camera will not be able to detect the light from your face so the camera will shut down.',
            id: '36',
            language: 'en'
          },
          {
            text: 'It is my main home computer. It is fast and portable,',
            id: '37',
            language: 'en'
          },
          {
            text: 'I use this product for work. I have been very pleased.',
            id: '38',
            language: 'en'
          },
          {
            text: "This item was defective and sucked 20+ hours of my life that I will never get back. After extensive troubleshooting on my own (and I'm no rookie to laptops or Dells) and extensive technical support, it appears I got a lemon. My HDMI port on the side worked erratically, meaning sometimes my external monitor would be detected, and other times it would not. I'd shut my computer to sleep, wake back up, and settings would be changed. Incredibly frustrating. Plugged my old laptop back in and was never so happy to box something up and send it back!",
            id: '39',
            language: 'en'
          },
          {
            text: 'I have been using Dell laptops since 2006, when I started my consulting business. The single most important feature to me is product reliability; the second one is support, and Dell always meets those two needs for me.',
            id: '40',
            language: 'en'
          },
          {
            text: 'DO NOT BUY this laptop as it having lots of Performance issues. My laptop HDD, Wifi and Bluetooth Adapter got replaced during repair. Customer server is awful, removed MS Office 365 while returning back from repair as ask me to contact Microsoft which is bizarre.',
            id: '41',
            language: 'en'
          },
          {
            text: 'This is my second Dell and I have had nothing but issues since buying 6 months back. \n' +
              'BIOS issues and then done a software update few months back and my display would not work. Laptop has been slow and buggy from day one. Highly disappointed.',
            id: '42',
            language: 'en'
          },
          {
            text: 'The Latitude model laptops from Dell are always top quality.  The image on the 15" panel is very clear and the keyboard and tracking pad are easy to use.  Great system for any office.',
            id: '43',
            language: 'en'
          },
          {
            text: "I haven't used it that much.  Waiting on some software as I will be using this as my personal laptop. My son recommended it.  Let's hope it turns out to be as good as he claims it to be.",
            id: '44',
            language: 'en'
          },
          { text: 'General & business use.', id: '45', language: 'en' },
          {
            text: 'Very easy to setup in our enviroment.',
            id: '46',
            language: 'en'
          },
          {
            text: 'The only thing is that it needs more USB C connections',
            id: '47',
            language: 'en'
          },
          {
            text: 'good size display, having the keypad is a great ++ for me',
            id: '48',
            language: 'en'
          },
          { text: 'I use it at home', id: '49', language: 'en' },
          { text: 'my everything', id: '50', language: 'en' },
          { text: 'Loving it so far.', id: '51', language: 'en' },
          {
            text: "User-friendly, lightweight, built in lit keyboard nice touch. Multiple side usb outlet to connect accessories. I'm still learning to explore more",
            id: '52',
            language: 'en'
          },
          {
            text: 'Purchased for a client, handles her workflow brilliantly and should easily last her four or five years before her next upgrade',
            id: '53',
            language: 'en'
          },
          {
            text: 'I am very happy with my Latitude 5550. The only thing was the delivery: it was scheduled on Feb 12 2025 but was delivered ONE WEEK later. I subscribed to receive delivery alerts but did not get anything. When following the tracking number, I learned that the delivery was posponed.\n' +
              'Dell should check its communication system and do business with a better delivering company.',
            id: '54',
            language: 'en'
          },
          {
            text: 'I purchased this to replace a Latitude purchased in 2020, mainly because I needed 1Tb of on board storage.  Working great so far!',
            id: '55',
            language: 'en'
          },
          {
            text: "It's a great laptop for work, it runs fast and I have not had any issues.",
            id: '56',
            language: 'en'
          },
          {
            text: 'This laptop is thin enough to carry, yet large enough to not have to squint to see the screen.',
            id: '57',
            language: 'en'
          },
          {
            text: 'I always struggle to make contact with Dell account managers to purchase dell laptops globally - AUS is a little better. US probably the worst and my UK account manager, with whom I make most of my purchases appears to have no control over this.',
            id: '58',
            language: 'en'
          },
          {
            text: 'very fast, I use this for my accounting business',
            id: '59',
            language: 'en'
          },
          {
            text: 'If you have your webcam on at night when it is dark in the room and you move away from the camera, the camera will not be able to detect the light from your face so the camera will shut down.',
            id: '60',
            language: 'en'
          },
          {
            text: 'It is my main home computer. It is fast and portable,',
            id: '61',
            language: 'en'
          },
          {
            text: 'I use this product for work. I have been very pleased.',
            id: '62',
            language: 'en'
          },
          {
            text: "This item was defective and sucked 20+ hours of my life that I will never get back. After extensive troubleshooting on my own (and I'm no rookie to laptops or Dells) and extensive technical support, it appears I got a lemon. My HDMI port on the side worked erratically, meaning sometimes my external monitor would be detected, and other times it would not. I'd shut my computer to sleep, wake back up, and settings would be changed. Incredibly frustrating. Plugged my old laptop back in and was never so happy to box something up and send it back!",
            id: '63',
            language: 'en'
          },
          {
            text: 'I have been using Dell laptops since 2006, when I started my consulting business. The single most important feature to me is product reliability; the second one is support, and Dell always meets those two needs for me.',
            id: '64',
            language: 'en'
          },
          {
            text: 'DO NOT BUY this laptop as it having lots of Performance issues. My laptop HDD, Wifi and Bluetooth Adapter got replaced during repair. Customer server is awful, removed MS Office 365 while returning back from repair as ask me to contact Microsoft which is bizarre.',
            id: '65',
            language: 'en'
          },
          {
            text: 'This is my second Dell and I have had nothing but issues since buying 6 months back. \n' +
              'BIOS issues and then done a software update few months back and my display would not work. Laptop has been slow and buggy from day one. Highly disappointed.',
            id: '66',
            language: 'en'
          },
          {
            text: 'The Latitude model laptops from Dell are always top quality.  The image on the 15" panel is very clear and the keyboard and tracking pad are easy to use.  Great system for any office.',
            id: '67',
            language: 'en'
          },
          {
            text: "I haven't used it that much.  Waiting on some software as I will be using this as my personal laptop. My son recommended it.  Let's hope it turns out to be as good as he claims it to be.",
            id: '68',
            language: 'en'
          },
          { text: 'General & business use.', id: '69', language: 'en' },
          {
            text: 'Very easy to setup in our enviroment.',
            id: '70',
            language: 'en'
          },
          {
            text: 'The only thing is that it needs more USB C connections',
            id: '71',
            language: 'en'
          },
          {
            text: 'good size display, having the keypad is a great ++ for me',
            id: '72',
            language: 'en'
          },
          { text: 'I use it at home', id: '73', language: 'en' },
          {
            text: 'I use this laptop when working from home or through a dell dock attached to multi screens at work. With a little tweaking this can handle all my daily tasks with no issues at all.',
            id: '74',
            language: 'en'
          },
          { text: 'Loving it so far.', id: '75', language: 'en' },
          {
            text: "User-friendly, lightweight, built in lit keyboard nice touch. Multiple side usb outlet to connect accessories. I'm still learning to explore more",
            id: '76',
            language: 'en'
          },
          {
            text: 'Purchased for a client, handles her workflow brilliantly and should easily last her four or five years before her next upgrade',
            id: '77',
            language: 'en'
          },
          {
            text: 'I am very happy with my Latitude 5550. The only thing was the delivery: it was scheduled on Feb 12 2025 but was delivered ONE WEEK later. I subscribed to receive delivery alerts but did not get anything. When following the tracking number, I learned that the delivery was posponed.\n' +
              'Dell should check its communication system and do business with a better delivering company.',
            id: '78',
            language: 'en'
          },
          {
            text: 'I purchased this to replace a Latitude purchased in 2020, mainly because I needed 1Tb of on board storage.  Working great so far!',
            id: '79',
            language: 'en'
          },
          {
            text: "It's a great laptop for work, it runs fast and I have not had any issues.",
            id: '80',
            language: 'en'
          },
          {
            text: 'This laptop is thin enough to carry, yet large enough to not have to squint to see the screen.',
            id: '81',
            language: 'en'
          },
          {
            text: 'I always struggle to make contact with Dell account managers to purchase dell laptops globally - AUS is a little better. US probably the worst and my UK account manager, with whom I make most of my purchases appears to have no control over this.',
            id: '82',
            language: 'en'
          },
          {
            text: 'very fast, I use this for my accounting business',
            id: '83',
            language: 'en'
          },
          {
            text: 'If you have your webcam on at night when it is dark in the room and you move away from the camera, the camera will not be able to detect the light from your face so the camera will shut down.',
            id: '84',
            language: 'en'
          },
          {
            text: 'It is my main home computer. It is fast and portable,',
            id: '85',
            language: 'en'
          },
          {
            text: 'I use this product for work. I have been very pleased.',
            id: '86',
            language: 'en'
          },
          {
            text: "This item was defective and sucked 20+ hours of my life that I will never get back. After extensive troubleshooting on my own (and I'm no rookie to laptops or Dells) and extensive technical support, it appears I got a lemon. My HDMI port on the side worked erratically, meaning sometimes my external monitor would be detected, and other times it would not. I'd shut my computer to sleep, wake back up, and settings would be changed. Incredibly frustrating. Plugged my old laptop back in and was never so happy to box something up and send it back!",
            id: '87',
            language: 'en'
          },
          {
            text: 'I have been using Dell laptops since 2006, when I started my consulting business. The single most important feature to me is product reliability; the second one is support, and Dell always meets those two needs for me.',
            id: '88',
            language: 'en'
          },
          {
            text: 'DO NOT BUY this laptop as it having lots of Performance issues. My laptop HDD, Wifi and Bluetooth Adapter got replaced during repair. Customer server is awful, removed MS Office 365 while returning back from repair as ask me to contact Microsoft which is bizarre.',
            id: '89',
            language: 'en'
          },
          {
            text: 'This is my second Dell and I have had nothing but issues since buying 6 months back. \n' +
              'BIOS issues and then done a software update few months back and my display would not work. Laptop has been slow and buggy from day one. Highly disappointed.',
            id: '90',
            language: 'en'
          },
          {
            text: 'The Latitude model laptops from Dell are always top quality.  The image on the 15" panel is very clear and the keyboard and tracking pad are easy to use.  Great system for any office.',
            id: '91',
            language: 'en'
          },
          {
            text: "I haven't used it that much.  Waiting on some software as I will be using this as my personal laptop. My son recommended it.  Let's hope it turns out to be as good as he claims it to be.",
            id: '92',
            language: 'en'
          },
          { text: 'General & business use.', id: '93', language: 'en' },
          {
            text: 'Very easy to setup in our enviroment.',
            id: '94',
            language: 'en'
          },
          {
            text: 'The only thing is that it needs more USB C connections',
            id: '95',
            language: 'en'
          },
          {
            text: 'good size display, having the keypad is a great ++ for me',
            id: '96',
            language: 'en'
          },
          { text: 'I use it at home', id: '97', language: 'en' },
          {
            text: 'I use this laptop when working from home or through a dell dock attached to multi screens at work. With a little tweaking this can handle all my daily tasks with no issues at all.',
            id: '98',
            language: 'en'
          },
          {
            text: 'Under the hood, the laptop is solid. But the case makes it feel plastic.',
            id: '99',
            language: 'en'
          }
        ]);
    })

    test('testing call with incorrect product id', async () => {
      const productId = 'test';
      const size = 25;
      const pages = 3;

      
      const comments = await ReviewService.getComments(size, pages, productId);

      expect(comments).toEqual([]);
    })

    test('it should stop fetching if maxPages is reached', async () => {
      const productId = 'precision-16-5690-laptop';

      const result = await ReviewService.getComments(2, 0, productId); // Only 1 page will be fetched
      expect(result.length).toBe(2);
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
    
    const result = await ReviewService.createSentiment(fakeComments);
    
    expect(result.score).toBeGreaterThan(0);
    expect(result.confidenceLevel).toBeGreaterThan(0);
    expect(result.features).toHaveProperty('product');
    expect(result.features).toHaveProperty('bad');
  })
})
