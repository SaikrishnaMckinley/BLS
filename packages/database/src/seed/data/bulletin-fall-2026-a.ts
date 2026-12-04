import type { SeedArticle } from "./bulletin-types";

/**
 * Fall 2026 BLSA Bulletin — "Minds in Motion".
 * Text transcribed from the supplied PDF (BLSA_Bulletin_2026_8.pdf). Images and
 * content are property of the Boston Latin School Association.
 */
export const articlesA: SeedArticle[] = [
  {
    slug: "a-letter-to-our-community",
    title: "A Letter to Our Community",
    kicker: "From the Head of School & BLSA President",
    dek: "Curiosity is not simply asking questions; it means asking better ones, changing your mind when the evidence demands it, and staying teachable.",
    byline: "Jason P. Gallagher ’91, P’18,’21 and Peter G. Kelly ’83",
    section: "letter",
    pageStart: 3,
    readingMinutes: 3,
    hero: "gallagher-and-kelly",
    heroLayout: "split",
    body: [
      { type: "paragraph", text: "Dear Alumni and Friends," },
      {
        type: "paragraph",
        dropCap: true,
        text: "We are excited to share with you this edition of the BLSA Bulletin. In these pages we explore curiosity: the discipline of staying with a difficult idea long enough for it to become more complicated before it becomes clear. Curiosity is not simply asking questions; it means asking better ones, changing your mind when the evidence demands it, and recognizing that certainty often marks the end of learning, while uncertainty is often where learning begins.",
      },
      { type: "paragraph", text: "These habits are cultivated every day inside the classrooms of Boston Latin School." },
      {
        type: "paragraph",
        text: "As you will see throughout this magazine, they rarely remain confined to school. The students, faculty, and alumni featured in these pages work, study, create, serve, and lead in remarkably different ways. Yet they share something recognizable: They continue to approach unfamiliar problems with openness rather than certainty, remain willing to learn from people unlike themselves, and continue asking questions long after they have earned the credentials that might have allowed them to stop. That might be one of the quiet gifts of a Latin School education.",
      },
      {
        type: "paragraph",
        text: "This community continues to value thoughtful inquiry, even as the wider world moves quickly toward easy answers. Intellectual confidence does not come from believing we know everything; it comes from trusting that we know how to learn.",
      },
      {
        type: "pullquote",
        text: "Knowledge and character still matter here, and so, just as much, does staying teachable.",
      },
      {
        type: "paragraph",
        text: "Nearly four centuries after Boston Latin School was founded, that spirit remains remarkably consistent. Knowledge and character still matter here, and so, just as much, does staying teachable.",
      },
      {
        type: "paragraph",
        text: "Thank you for your commitment to the success of this school and its students, and for celebrating the power of curiosity within our community.",
      },
      {
        type: "sidebar",
        title: "In Memoriam",
        body: [
          "This edition of the Bulletin is dedicated to Ellen Barnett, the BLSA’s Director of Communications, who unexpectedly passed away after substantially completing this publication.",
        ],
      },
    ],
  },
  {
    slug: "before-independence-was-an-answer",
    title: "Before Independence Was an Answer, It Was a Question",
    kicker: "Heritage",
    dek: "In 1776, five men educated at Boston Latin School were among the 56 who signed the Declaration of Independence.",
    section: "heritage",
    pageStart: 2,
    readingMinutes: 2,
    hero: "founder-benjamin-franklin",
    heroLayout: "founders",
    body: [
      {
        type: "paragraph",
        dropCap: true,
        text: "What if government derived its authority from the people? What if inherited assumptions could be challenged? What if a nation could be built around a radically different idea?",
      },
      {
        type: "paragraph",
        text: "In 1776, five men educated at Boston Latin School — John Hancock, Samuel Adams, Benjamin Franklin, Robert Treat Paine, and William Hooper — were among the 56 who signed the Declaration of Independence.",
      },
      {
        type: "gallery",
        items: [
          { media: "founder-benjamin-franklin", caption: "Ben Franklin · Entered 1714" },
          { media: "founder-samuel-adams", caption: "Samuel Adams · Entered 1729" },
          { media: "founder-robert-treat-paine", caption: "Robert Treat Paine · Entered 1738" },
          { media: "founder-william-hooper", caption: "William Hooper · Entered 1749" },
          { media: "founder-john-hancock", caption: "John Hancock · Entered 1750" },
        ],
      },
      {
        type: "paragraph",
        text: "As the United States marks its 250th anniversary year, BLS honors their place in the nation’s founding — and the enduring responsibility to remain curious, asking how the Declaration’s promises of liberty and equality might be more fully realized.",
      },
    ],
  },
  {
    slug: "the-next-language",
    title: "The Next Language",
    subject: "Paul V. Mockapetris ’66",
    kicker: "Alumni Profile",
    dek: "Long before he designed the Domain Name System, Paul Mockapetris ’66 learned something harder to name: Knowledge has a way of becoming useful long after the lesson is over.",
    section: "feature",
    pageStart: 4,
    readingMinutes: 9,
    hero: "paul-mockapetris-portrait",
    heroLayout: "portrait",
    accent: "violet",
    isFeature: true,
    body: [
      { type: "paragraph", dropCap: true, text: "The line beneath Mockapetris’ photograph in the 1966 Liber Actorum comes from Ovid:" },
      { type: "pullquote", text: "Fas est et ab hoste doceri.", attribution: "It is permissible to learn even from an enemy." },
      {
        type: "paragraph",
        text: "It is a curious line to find beneath the photograph of the teenager who would go on to invent the Domain Name System — and an apt one. Knowledge he did not value for one reason would prove useful for another.",
      },
      { type: "image", media: "paul-mockapetris-1966", caption: "Mockapetris in 1966.", layout: "portrait" },
      {
        type: "paragraph",
        text: "“I was always attracted to the sciences,” Mockapetris says of his years at Boston Latin School. Physics interested him most. Computing was something else: an interest he explored at BLS, without imagining where it might lead.",
      },
      { type: "heading", text: "The Key" },
      {
        type: "paragraph",
        text: "Mockapetris enrolled in a summer class for Boston-area high school students at the MIT School of Engineering. The instructor was Dr. Stuart Madnick. Madnick had his students work on a computer in MIT’s AeroAstro Department. Mockapetris would later call Madnick a role model and hero.",
      },
      {
        type: "paragraph",
        text: "One day while working on the computer, the woman supervising the room needed to leave. “You’re a student, right?” she asked. Mockapetris said yes. He was. Just not an MIT student. He was still at Boston Latin School.",
      },
      {
        type: "paragraph",
        text: "She gave him a key and asked him to lock up when he was finished. “So yeah,” he says. “That was the way.”",
      },
      {
        type: "paragraph",
        text: "Mockapetris also discovered a computer at Boston Technical High School he could use when it was free. “There were a bunch of computers that were underutilized at the time,” he says. Between Tech and his key to MIT’s Building 41, he had places to keep learning.",
      },
      { type: "heading", text: "The Field Beside the Field" },
      {
        type: "paragraph",
        text: "When he entered MIT, studying physics remained the plan. Computing was initially the job on the side. “Computers were, in my freshman through junior years at MIT, purely the way to make a little pocket money on the side,” he says. “It wasn’t my one true love.”",
      },
      {
        type: "paragraph",
        text: "The work expanded. Through MIT’s student employment office, he worked for Professor Nicholas P. Negroponte at the Architecture Machine Group, a predecessor of the MIT Media Lab. He also worked at IBM’s Cambridge Scientific Center.",
      },
      {
        type: "paragraph",
        text: "“The IBM people would see me around,” he recalls. “[They’d say] ‘Well, Paul, do you want to do something else as well?’ And so I said, ‘Yeah, sure.’ For that time, I had unlimited access to computer stuff.”",
      },
      {
        type: "paragraph",
        text: "MIT faculty noticed the contrast. “They sort of sat me down and said, ‘You know, Paul, you’re struggling as a physicist, and in your spare time, you’re doing things at IBM that leave the professional staff impressed.’” Their advice: Finish the physics degree, then move into computer science.",
      },
      { type: "heading", text: "Where Two Fields Touch" },
      {
        type: "paragraph",
        text: "Physics did not become irrelevant. It became useful in a different way. At the University of California, Irvine, Mockapetris worked with Dr. David Farber, later known as the “Grandfather of the Internet,” on distributed computing and networking. It was Farber who introduced him to Carver Mead, now the Gordon and Betty Moore Professor of Engineering and Applied Science emeritus, at Caltech, and that connection brought physics and computing together more explicitly.",
      },
      {
        type: "paragraph",
        text: "Mead introduced Mockapetris to integrated circuit (IC) design and let him audit courses at Caltech. The simulations ran on an IBM mainframe using punched cards, which took hours to process. Mockapetris remembers submitting a card deck around 8 p.m., going out for a chili dog, and returning at 10 p.m. to see whether the results were ready.",
      },
      {
        type: "paragraph",
        text: "He wanted that same IC simulation program so he could run it instead on a time-sharing computer at Irvine. He was warned that it was stored on magnetic tape in an arcane IBM format. “I eat that for breakfast,” he recalls thinking.",
      },
      {
        type: "paragraph",
        text: "He moved the simulation work from Caltech to Irvine. Then the phone began to ring. Because he understood both physics and computer science, people brought him problems that required both.",
      },
      {
        type: "pullquote",
        text: "I just believe in that as a principle: that usually you can find opportunity where two fields touch.",
        attribution: "Paul V. Mockapetris ’66",
      },
      { type: "heading", text: "The Uninteresting Problem" },
      {
        type: "paragraph",
        text: "The early internet depended on a centrally maintained file called hosts.txt to match computer names with numerical addresses. The arrangement became increasingly difficult to manage as the network grew. One person at the Stanford Research Institute had to add each name. Weekend or holiday requests had to wait.",
      },
      { type: "paragraph", text: "“Nobody thought it was a particularly interesting problem to solve,” Mockapetris says." },
      {
        type: "paragraph",
        text: "Mockapetris’ answer was the Domain Name System. In 1983, he authored the documents RFC 882 and RFC 883, which set out the concepts and implementation of DNS. Instead of relying on one master list, the new architecture distributed naming information across the network.",
      },
      {
        type: "paragraph",
        text: "“The DNS allowed the internet to get bigger,” he says, “and then it also allowed people to put other things in there other than just machine names.”",
      },
      { type: "image", media: "dns-rfc-family-tree", caption: "Slide from Mockapetris’ presentation about DNS.", layout: "wide" },
      { type: "heading", text: "The One That Didn’t Happen" },
      {
        type: "paragraph",
        text: "Years later, Mockapetris proposed extending DNS to index the entire internet. National Science Foundation reviewers said indexing thousands of machines was impossible. “In retrospect, I was sort of thinking about inventing Google,” he says.",
      },
      {
        type: "paragraph",
        text: "Mockapetris did not know enough to take the idea to venture capital or seek another route. “You need to figure out when you need to shift gears,” he says. “You also always want to be able to know what the choices are.”",
      },
      {
        type: "paragraph",
        text: "He calls part of that process “intellectual reconnaissance”: mapping what exists, what choices are available, and what remains unknown. “The better the map you have,” he says, “the better choices you can make.”",
      },
      { type: "heading", text: "Ancient Greek, Meet the Internet" },
      {
        type: "paragraph",
        text: "Mockapetris remembers that at UC Irvine, the scientists were not initially clamoring to use the emerging computer network. Scholars of ancient Greek, however, were.",
      },
      {
        type: "paragraph",
        text: "He recalls people working with the Thesaurus Linguae Graecae exchanging pieces of Greek text with colleagues. Physical mail could take weeks. Electronic communication could bring a response the next day.",
      },
      {
        type: "paragraph",
        text: "“The ancient Greek faculty said, ‘Oh, this internet thing is really great,’” he says. For a BLS graduate, the connection had its own symmetry. “I sort of think that I was paying it back for the classics at Boston Latin School,” he says.",
      },
      {
        type: "gallery",
        items: [
          { media: "paul-mockapetris-rome-1996", caption: "Rome, 1996." },
          { media: "paul-mockapetris-honoris-causa", caption: "Receiving a Doctor Honoris Causa at Miguel Hernández University." },
        ],
      },
      { type: "heading", text: "Beyond the Edge" },
      {
        type: "paragraph",
        text: "Mockapetris didn’t always know where the knowledge he gained at BLS and beyond was going, but he looks back with an understanding of the throughline they delivered in the mind that has become who he is.",
      },
      {
        type: "paragraph",
        text: "French, physics, computing, integrated circuits, ancient Greek, cooking: In Mockapetris’ account, subjects separated by classrooms and decades keep finding one another again. That is also how Mockapetris defines curiosity.",
      },
      {
        type: "paragraph",
        text: "“Seeing two things and figuring out how you put them together,” he says. “For me, curiosity is, ‘Okay, I want to find something else to think about putting together.’”",
      },
      {
        type: "paragraph",
        text: "The advice he gives students is not to predict which subject will matter. His own history offers little evidence that such predictions would work. “You’ve got to go exploring and you’ve got to go to the edge of what you know and go a little bit beyond it,” he says.",
      },
      {
        type: "paragraph",
        text: "For a seventh-grader beginning at BLS, he makes the proposition broader still. “I think you’ve got to believe that pretty much all knowledge is good,” Mockapetris says. “You must allocate a certain amount of your life to just exploring what you don’t know.”",
      },
      {
        type: "list",
        title: "Intellectual Reconnaissance",
        style: "terms",
        items: [
          { term: "Go to the edge.", detail: "“You’ve got to go exploring and you’ve got to go to the edge of what you know and go a little bit beyond it.”" },
          { term: "Look for the intersections.", detail: "“I believe in finding opportunity where two fields touch.”" },
          { term: "Know the terrain.", detail: "“The better the map you have, the better the choices you can make.”" },
          { term: "Follow the side road.", detail: "“Computers were … purely the way to make a little pocket money on the side. It wasn’t my one true love.”" },
          { term: "Leave room to wander.", detail: "“You must allocate a certain amount of your life to just exploring what you don’t know.”" },
        ],
      },
    ],
  },
  {
    slug: "changing-the-shape-of-opportunity",
    title: "Changing the Shape of Opportunity",
    subject: "Saamra Mekuria-Grillo ’98",
    kicker: "Alumna Q&A",
    dek: "Renaissance woman (and 1998 valedictorian) Saamra Mekuria-Grillo ’98 follows questions until they become careers.",
    section: "feature",
    pageStart: 8,
    readingMinutes: 8,
    hero: "mekuria-grillo-family",
    heroLayout: "cover",
    accent: "gold",
    body: [
      {
        type: "paragraph",
        dropCap: true,
        text: "At 23, she helped launch Google’s Hyderabad office. Next came Bain & Company, the Pahara Institute, Formation Ventures, and today, Kindred, a platform for building the social capital essential to business. Her story spans technology, consulting, leadership development, and entrepreneurship, each move raising questions about who gets to build, how opportunity spreads, and the power of human connection.",
      },
      { type: "heading", text: "An Education in Possibility" },
      {
        type: "qa",
        question: "Boston Latin School asks students to confront difficult material early. What did that teach you to do when you did not immediately know the answer?",
        answer: [
          "Everyone had high expectations for each student because they believed we were capable of meeting them.",
          "In that kind of environment, even when things get tough, you are receiving the message that people know you can do it. That gave me the confidence to continue trying when I faced challenges I had not encountered before.",
        ],
      },
      {
        type: "qa",
        question: "Where do you recognize the beginnings of the way you approach questions now?",
        answer: [
          "I remember Mr. Akeson, whom I had for earth science and later AP biology. He really loved what he taught, and science is a natural place to ask questions. He taught us the scientific method but also made us understand that science contains many unanswered questions. If you wanted to be a scientist, which I thought I did, you had to ask questions worth exploring and then determine how to answer them.",
          "I also think about Latin. It is a language of decoding: You learn the code, take it step by step, understand each component, and only then understand the whole sentence. It taught me a structured way to figure out what something means.",
        ],
      },
      { type: "image", media: "mekuria-grillo-portrait", caption: "Saamra Mekuria-Grillo ’98 on the questions that carried her from one remarkable career to the next.", layout: "portrait" },
      { type: "heading", text: "Where There Was No Map" },
      {
        type: "qa",
        question: "You have moved through technology, consulting, leadership development, and entrepreneurship. What question has followed you across those worlds?",
        answer: [
          "Until recently, I didn’t recognize the question: How do we activate social capital?",
          "Mr. C. (headmaster emeritus Michael G. Contompasis ’57) was a master of it. He had relationships with top college admissions people, and somehow, with a student body the size of BLS, he knew every student and what interested each of us. He helped us navigate webs of relationships that could get us where we needed to be.",
          "My work now asks how we might augment that human ability with technology — how social capital can become a resource. Some organizations and schools, including BLS, create networks of relationships that endure. Elsewhere, the infrastructure or resources to activate those relationships may not exist. How can technology help the humans in those settings connect people with less friction and better information?",
        ],
      },
      {
        type: "qa",
        question: "At 23, you helped establish Google’s office in Hyderabad. What did working in an unfamiliar context require you to reconsider?",
        answer: [
          "I still do not really know why they said, “Go to Hyderabad. You’ll do great.” I benefited from an incredible manager and other experienced colleagues who taught me what it meant to launch and grow a team.",
          "Many of the people we hired had not had a computer or internet access at home. They were entering jobs that depended on computer skills without the same fluency that I had developed. These were incredibly smart, capable people; they simply had not had as much exposure. Part of our job was to provide that learning.",
          "At the same time, many had gone through engineering programs and possessed extraordinary problem-solving abilities. When the engineers in Mountain View did not have time to build tools we needed, people on our team built them. I learned to recognize the assets people brought while not assuming that they came from the same experiences I did.",
        ],
      },
      { type: "heading", text: "Reimagining Who Creates" },
      {
        type: "qa",
        question: "What did Formation Ventures reveal about who sees themselves as an entrepreneur?",
        answer: [
          "You can understand every step of entrepreneurship intellectually and still not see yourself as an entrepreneur. You need a model that feels familiar: someone who makes you think, “That seems like something I could do.”",
          "I searched YouTube for profiles that reflected the identities of the young people we hoped to serve. I could not find what we needed. So I made them.",
          "In 2020, I contacted about 100 entrepreneurs of different races, genders, ages, and kinds of experience, with an emphasis on younger people who might feel proximate to our students. Fifteen or 16 agreed to record their stories. We shipped each person a small camera kit, and I spent much of that pandemic summer editing the videos by hand.",
        ],
      },
      {
        type: "pullquote",
        text: "I used to think readiness meant having all the answers. And now I think it actually means asking the right questions.",
        attribution: "Saamra Mekuria-Grillo ’98",
      },
      { type: "heading", text: "The Ways Opportunity Travels" },
      {
        type: "qa",
        question: "The seed of Kindred was present in Formation Ventures. What did your earlier work reveal that called for something new?",
        answer: [
          "Formation Ventures focused on entrepreneurial learning and helping young people pursue entrepreneurial paths with greater success. But entrepreneurship always involves relationships: Whom do you know? How do you navigate the social capital you have and continue to build it? Near-peer mentorship was one powerful part of our early work.",
          "I began to see that social capital was not only powerful but deeply connected to my own experience — and that too little attention and investment were directed toward it. At the same time, it will matter more as our world becomes more integrated with AI. Early career individuals use AI to prepare applications; companies use AI to review them; sometimes humans never connect.",
          "Technology is often more financially efficient. But unless we create tools that use it in pro-social ways, we will remain in a period when too many people have forgotten the value of human connection. I felt both a pull toward the work and a push: This is a need that must be addressed. Kindred is a technology company focused on strengthening professional relationships and helping organizations make better use of their networks.",
        ],
      },
      { type: "image", media: "mekuria-grillo-ted", caption: "Mekuria-Grillo at her February 2024 TED talk, “Yes, you can be an entrepreneur too.”", layout: "wide" },
      {
        type: "qa",
        question: "You describe yourself as an avid technologist. What must remain human?",
        answer: [
          "Trust. There is something about being in relationship with another person that allows a deep layer of trust to develop. People are trying to build trust with machines now, and I do not think it is going particularly well.",
          "I spent hours in person with my mentors at Google. I do not think we would have had the relationships we still have today without that time together. I met my husband at work. I have also worked remotely since 2011, so I believe in what technology allows us to do. But we have to devise new ways to fill what is lost. What only humans can do — and what only humans should do — may mean different things to different people. For me, it comes down to whom and what we can trust.",
        ],
      },
      {
        type: "revisions",
        title: "What Experience Revised",
        items: [
          { topic: "Entrepreneur", before: "I used to think an entrepreneur was someone who had a store or a product.", now: "Now I think an entrepreneur can be anyone solving a problem beyond themselves." },
          { topic: "Success", before: "I used to think success required being the one in charge.", now: "Now I think success means operating at your highest and best level, whatever your role." },
          { topic: "Network", before: "I used to think a network was a specifically organized group of people.", now: "Now I think a network can appear anywhere, in any space." },
          { topic: "Education", before: "I used to think education could solve any problem.", now: "Now I think there are many other things we must attend to if we are to create the world we want to see." },
        ],
      },
    ],
  },
  {
    slug: "figuring-it-out",
    title: "Figuring It Out",
    subject: "Jesse Southwick ’94 & Aaron Osowiecki",
    kicker: "Faculty",
    dek: "Jesse Southwick ’94, P’28,’30 and Aaron Osowiecki P’22 have spent years building a physics curriculum around questions rather than answers.",
    section: "feature",
    pageStart: 11,
    readingMinutes: 8,
    hero: "physics-classroom-osowiecki",
    heroLayout: "cover",
    accent: "violet",
    body: [
      {
        type: "paragraph",
        text: "What their students build along the way is something larger: the confidence to wonder, wrestle with uncertainty, and trust their own minds.",
      },
      { type: "paragraph", dropCap: true, text: "Jesse Southwick has a tell." },
      {
        type: "paragraph",
        text: "His students know it. Someone asks an unexpected question or solves something in a way he hadn’t considered, and Southwick stops and scratches his head. That is when things are getting good. “I think that happens when those good questions happen,” he says. “And that keeps it interesting for me as well.”",
      },
      {
        type: "paragraph",
        text: "Southwick’s physics teaching collaborator, longtime educator Aaron Osowiecki, is after much the same thing. He wants students talking to each other, arguing an idea, trying something they aren’t sure will work. He wants them comfortable enough to be wrong. He wants them curious enough to find out why. And, eventually, he wants them not to need him at all.",
      },
      {
        type: "paragraph",
        text: "Southwick and Osowiecki have spent years exploring the territory between those moments: the scratch of the head and the teacher getting out of the way.",
      },
      { type: "heading", text: "Questions, Homegrown" },
      {
        type: "paragraph",
        text: "Their collaboration produced Energizing Physics, a curriculum shaped by the students who encounter it. Southwick calls it “our own little BLS-created curriculum,” though it has traveled well beyond the school. Its premise is deceptively simple: Begin with what students think rather than what the teacher knows.",
      },
      {
        type: "paragraph",
        text: "Students make predictions, explore possibilities, and compare ideas. Only later does the class arrive together at an explanation. Southwick says the goal is for “teacher talking time” to be relatively minor, mostly drawing together what students have already begun to discover.",
      },
      {
        type: "paragraph",
        text: "“It was built over years and years of asking questions and then tweaking our questions,” Southwick says. A misunderstanding or an unexpected approach can reshape the questions next year’s students encounter.",
      },
      {
        type: "paragraph",
        text: "Physics can unsettle students who have mastered other demanding subjects and arrive without the same foothold. “It’s still a new thing for them,” he says, “and presents new challenges and new ways of thinking that I enjoy.”",
      },
      { type: "pullquote", text: "The answer is not to make physics less difficult. It is to make not knowing less frightening." },
      { type: "heading", text: "Please, Be Wrong" },
      {
        type: "paragraph",
        text: "Osowiecki has a name for the territory before understanding arrives: “productive confusion.” “A lot of students get frustrated when they’re not sure what’s going on yet, they’re still figuring it out,” he says. “They just want the right answer.”",
      },
      {
        type: "paragraph",
        text: "Osowiecki might send students who believe one answer to one side of the classroom and those who believe another to the opposite side. Their assignment: Convince somebody to move.",
      },
      {
        type: "paragraph",
        text: "Are some students defending the wrong answer? “Oh yeah, of course,” he says. “The process of talking through things is what they’re going to have to do in the real world,” Osowiecki says. “They’re not going to know the right answers all the time.”",
      },
      { type: "image", media: "physics-class-discussion", layout: "wide" },
      {
        type: "paragraph",
        text: "Southwick welcomes wrong turns for much the same reason. Misconceptions are not simply errors to erase. They can reveal how a student is thinking and, sometimes, uncover a better question.",
      },
      {
        type: "paragraph",
        text: "In his advanced classes, several groups might solve the same problem in entirely different ways. Then somebody produces an approach Southwick hadn’t imagined. “There are often multiple ways to set up a problem, multiple solutions, multiple routes to get to a solution,” he says.",
      },
      { type: "heading", text: "Make the Familiar Strange" },
      {
        type: "paragraph",
        text: "One of Osowiecki’s early assignments asks students to measure their own speed. Then he takes away the stopwatch. They cannot use a phone or watch. Instead, students devise their own ways of measuring time: pendulums, water clocks, whatever they can make work, and take their inventions outside.",
      },
      { type: "paragraph", text: "Take an ordinary thing. Remove the assumption that you understand it. Look again." },
      { type: "image", media: "physics-measuring-speed", layout: "portrait" },
      {
        type: "paragraph",
        text: "Southwick does it with a collection of ramps and a marble. Students predict which ramp will make the marble travel fastest. Everyone can enter the conversation, because, as he says, “Everybody can make a prediction.” Only after testing their ideas do they begin discovering which variables matter and asking why.",
      },
      {
        type: "paragraph",
        text: "Osowiecki does it with the floor. “Think about jumping. Gravity is pulling you down. The floor is pushing back. If everything simply remains balanced, how did you get into the air?” Suddenly, standing on the floor is interesting.",
      },
      {
        type: "paragraph",
        text: "“I hope by the end of the year they start to look at things and try to wonder how they work and how they behave and why,” he says, “as opposed to just accepting.”",
      },
      {
        type: "paragraph",
        text: "Southwick tells students that “physics is everywhere”: their cell phones, the ocean, the planets, the sun. One course cannot follow every question. But students can acquire the instinct to ask one. “Almost anything you are curious about has some physics behind it,” Southwick says.",
      },
      { type: "heading", text: "When They Surprise You" },
      {
        type: "paragraph",
        text: "“What I most enjoy and keep finding astonishing is seeing that discovery and that curiosity bubble in,” Southwick says. “For different students, it happens at different times and in different ways and to different extents.” Their discoveries let him encounter familiar material anew. “Somehow that doesn’t get old,” he says. “That still is exciting to me.”",
      },
      {
        type: "paragraph",
        text: "Osowiecki gets surprised, too. In an AP class, a student offered Osowiecki a way to explain equilibrium that he had never considered before: something balanced precariously atop a hill versus something resting at the bottom of a bowl. “The student kind of made me think about it in a different way,” he says.",
      },
      { type: "heading", text: "Turn It Up" },
      {
        type: "paragraph",
        text: "Osowiecki has written physics songs. One, about Newton’s second law of motion, is sung to the tune of Bruce Springsteen’s “Born in the U.S.A.” “Every once in a while, I’ll see students out in town, and they’ll start singing those songs to me,” he laughs. One former student was still reminding him about the song more than 20 years after taking his class.",
      },
      {
        type: "paragraph",
        text: "Southwick’s delight is about students who arrive intimidated by physics and finish the year wanting more. Some seniors encounter the subject late, become captivated, and begin wondering about engineering or another field they had not previously considered. “I definitely have kids both for Physics I and AP Physics who kind of fall in love with it,” he says. “And that’s really exciting.”",
      },
      { type: "heading", text: "Dive Right In" },
      {
        type: "paragraph",
        text: "By the end of the year, Osowiecki can see a difference. “My AP students, I throw something out and they just dive right in,” he says. The uncertainty hasn’t disappeared; instead, what has changed is their response to it.",
      },
      {
        type: "paragraph",
        text: "Southwick sees students build what he calls “personal power”: the confidence to take something that initially seems complicated, break it apart, and work through it. The problems get harder over the course of a year, but the students become different thinkers, too. “They could be capable of figuring out something that they don’t yet understand,” he says.",
      },
      {
        type: "paragraph",
        text: "That is a considerable piece of intellectual muscle to carry out of a physics classroom. It is also recognizable within the larger education Boston Latin School asks of its students: Don’t merely accumulate answers. Learn how to encounter a question. Test what you think you know. Explain yourself. Listen. Revise. Keep going.",
      },
      {
        type: "paragraph",
        text: "Southwick reduces a year of that work to an almost comically simple sequence. “We don’t understand this, then we do some things.” By the end, he says, “we get better at that process.”",
      },
      {
        type: "paragraph",
        text: "Osowiecki knows he has reached the same place when he finds himself doing less. His students are talking. They are testing ideas against one another. They know how to begin even when they don’t know where they will end. “I try to stay out of their way,” he says.",
      },
      {
        type: "paragraph",
        text: "The teacher who began by asking the question can finally watch his students take it from there. “If the teacher’s done anything right,” Osowiecki says, “then the students don’t need the teacher anymore.”",
      },
      {
        type: "sidebar",
        title: "Energizing Physics",
        body: [
          "A curriculum built by asking questions — and paying attention to the answers. Energizing Physics did not arrive at Boston Latin School in a textbook box. Aaron Osowiecki and Jesse Southwick built it together, then kept building.",
          "At its center is an idea that sounds simple: Students should encounter a question before they encounter its answer. The curriculum draws on the 5E instructional model: engage, explore, explain, elaborate, and evaluate, and physics education research emphasizing conceptual understanding, peer discussion, and formative assessment.",
          "Energizing Physics has been shared as an open-source curriculum, and teachers elsewhere use all or parts of it in their own work.",
        ],
      },
      {
        type: "list",
        title: "The Energizing Physics Rhythm",
        style: "numbered",
        items: [
          { term: "Ask", detail: "What do you think?" },
          { term: "Predict", detail: "Commit to an idea before knowing the answer." },
          { term: "Explore", detail: "Test it." },
          { term: "Talk", detail: "Compare your reasoning with someone else’s." },
          { term: "Reconsider", detail: "What changed?" },
          { term: "Explain", detail: "What can you now say, and defend?" },
          { term: "Extend", detail: "What does this make you wonder next?" },
        ],
      },
    ],
  },
  {
    slug: "the-red-snapper-test",
    title: "The Red Snapper Test",
    subject: "Kysha Harriell ’91",
    kicker: "Alumna Profile",
    dek: "A Boston Latin School math class taught Kysha Harriell ’91 it was safe to be wrong out loud — and she has been asking whether advice accounts for the person receiving it ever since.",
    section: "feature",
    pageStart: 15,
    readingMinutes: 7,
    hero: "harriell-with-students",
    heroLayout: "split",
    accent: "gold",
    body: [
      {
        type: "paragraph",
        text: "Kysha Harriell ’91, a clinical professor of athletic training and associate dean for inclusive excellence and advocacy at the University of Miami, has spent her career asking whether the advice we give accounts for the person receiving it.",
      },
      {
        type: "paragraph",
        dropCap: true,
        text: "She keeps a photograph of a red snapper in her presentation slide deck. It appears on a screen in front of rooms full of doctors, nurses, and athletic trainers, sandwiched between slides about patient values and health literacy, and each time it appears, Harriell tells the same story.",
      },
      {
        type: "paragraph",
        text: "Years into her career, shortly after arriving at the University of Miami to pursue masters degrees in sports medicine and sports administration, and desperate for relief from allergies she’d tried everything to fix, she went to see a specialist recommended by a friend. He drew her blood, told her he’d found what she was allergic to, and prescribed a bland diet for 30 days. Specifically: red snapper and rice.",
      },
      {
        type: "paragraph",
        text: "He did not ask what she did for a living. He did not ask whether that was a diet she could actually follow. He delivered the instructions and left the room, and Harriell sat there with her mouth open, thinking about the fact that she was, at the time, traveling several days a week with basketball and track teams and had never in her life bought a whole red snapper. “Where do you buy red snapper? I don’t make that much. I can’t cook,” she remembers thinking.",
      },
      {
        type: "paragraph",
        text: "What stopped her from walking out of that office wasn’t the absurdity of the diet. It was a colder thought. She was a healthcare provider herself. How many times had she done exactly this to someone else: handed a patient a plan built for a version of their life that didn’t exist, without ever asking what their life actually looked like?",
      },
      {
        type: "paragraph",
        text: "That failure of imagination became a standing test Harriell applies to her own work and increasingly to an entire profession. The red snapper earned its place in her slide deck because it does something a bullet point cannot. It makes an audience laugh right before it makes them uncomfortable.",
      },
      { type: "heading", text: "The Phrase She’ll Trade Away" },
      {
        type: "paragraph",
        text: "For a decade, Harriell fought to get the field of athletic training to take the term “cultural competency” seriously. Then, having won that fight, she watched the phrase start to work against her. Early approaches amounted to lists of facts about groups of people, for instance, what someone from a given country might expect, or what someone of a given faith might avoid, and the research eventually caught up to what she’d started to suspect: All that information was backfiring. “It was actually causing people to make assumptions and not to ask more questions,” she said.",
      },
      {
        type: "paragraph",
        text: "So, she rebuilt the lesson plan for cultural competency in athletic training around a single, harder instruction — ask the patient, don’t assume — and delivered it in a University of Miami talk called “Ask the Right Questions,” styled like a TED Talk.",
      },
      {
        type: "paragraph",
        text: "She uses the same trick on skeptical colleagues. Take the contested phrase out of the sentence, she says, and ask the plain question underneath it. “Do you think it matters that you know who your patient is, so you can treat them right?” Nearly everyone says yes, she finds. “And I’m like, ‘Well, that’s cultural competency,’” she says. “But if you don’t want to call it that, we could call it whatever you want.” The argument, she’s found, is almost never about the goal.",
      },
      { type: "image", media: "harriell-panel-vilma", caption: "Harriell on a panel with one of the former athletes she worked with, Super Bowl champion, three-time Pro Bowler, and Fox NFL analyst Jonathan Vilma.", layout: "wide" },
      { type: "heading", text: "An Education That Didn’t Look Like One" },
      {
        type: "paragraph",
        text: "Harriell entered Boston Latin School in class IVB. She showed up after the social order had already settled; “Everyone seemed to know each other already,” she said. For a while, she wondered whether she belonged there at all. “I doubted if I was intelligent, if I could live up to this standard.”",
      },
      {
        type: "paragraph",
        text: "What reversed that doubt was Mr. Sylvester Keitt’s math class. It was a room, she said, where “everyone’s ideas and questions were welcome,” where being wrong out loud was treated not as a failure but as the actual mechanism of learning. It was also, she noted, the first math class where the person at the front of the room looked like her. “That had a big impact on me,” she said, “that if this person standing in front of the room could do it, then I could as well.”",
      },
      {
        type: "paragraph",
        text: "It was during her years on the track team at BLS that she found her passion. Limping into the training room with a pulled hamstring, she was met not by a nurse, as she had expected, but by an athletic trainer with a shelf of textbooks sitting in what she saw to be a converted closet. The trainer wanted to know about her, about more than just how she pulled her hamstring, but about who she was, answering every one of Harriell’s questions with another question. The conversation stayed with her. She became a kind of intern for the trainer and never went back to the track. She remains ever-grateful for the patient woman who took her under her wing.",
      },
      { type: "heading", text: "The Room Where the Rules Get Made" },
      {
        type: "paragraph",
        text: "After college, at the University of Miami, as she rose in her role as the athletic trainer, she gained her M.S.Ed. in Sports Administration and Ph.D. in Exercise Physiology. During that time she became a lecturer and leader at the university, eventually holding a senior associate deanship over an entire university division. “Prior to that, I always went into the room with, ‘What do I want to teach everyone?’” she said. “I realized that as a leader, my role was now to find out what everyone else wanted and needed.”",
      },
      {
        type: "paragraph",
        text: "That is, in miniature, the same reversal Mr. Keitt built into his classroom — trading the comfort of being right for the harder, better habit of finding out what you don’t yet know. It is why Harriell now serves as president of the Commission on Accreditation of Athletic Training Education, which helps set training standards for her field.",
      },
      { type: "pullquote", text: "I love being a clinician. I love being a teacher. But I also want to be in the room where systems change.", attribution: "Kysha Harriell ’91" },
      {
        type: "paragraph",
        text: "Nothing has ever slowed the questions. Only the rooms they’re asked in have changed, and every room she walks into now gets some version of the same test the red snapper failed: Does the expert in front of you really know who you are?",
      },
      { type: "image", media: "harriell-with-daughter", caption: "With daughter Viera Mayo Harriell.", layout: "inline" },
      {
        type: "sidebar",
        title: "The Swap",
        body: [
          "Harriell has one move: Take out the phrase people are stuck on. Instead, ask the plain question underneath it.",
          "A colleague balks at “cultural competency.” She asks: “Does it matter whether you know your patient? That’s cultural competency, call it whatever you want.”",
          "A conference session fills with the wrong audience year after year. She retitles the session “patient-centered care.” Same content, same argument, different door and this time, those who should hear the talk actually are there to listen.",
          "None of it is compromise. It’s translation and what made her love a math class where showing your work mattered more than being right.",
        ],
      },
    ],
  },
];
