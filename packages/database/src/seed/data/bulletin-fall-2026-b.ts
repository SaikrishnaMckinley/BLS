import type { SeedArticle } from "./bulletin-types";

export const articlesB: SeedArticle[] = [
  {
    slug: "curious-beyond-boundaries",
    title: "Curious Beyond Boundaries",
    kicker: "Alumni Around the World",
    dek: "Curiosity refuses to stay put. It crosses oceans, careers, languages, and disciplines — and pushes past the boundaries of what we imagine a life can hold.",
    section: "department",
    pageStart: 18,
    readingMinutes: 5,
    hero: "christina-donald",
    heroLayout: "atlas",
    body: [
      {
        type: "paragraph",
        dropCap: true,
        text: "These Boston Latin School alumni followed questions, interests, and possibilities outward, building lives far from where their stories began. What they found was more than distance: new ways of seeing, thinking, creating, and contributing. The world grew larger. So did they.",
      },
      {
        type: "profiles",
        items: [
          { name: "Bieta Andemariam ’04", media: "bieta-andemariam", location: "Kenya", quote: "The Facing History and Ourselves class sparked my curiosity about what happens when people fail in the worst of ways, both by becoming the perpetrator of horrible things against others — sometimes their own neighbors — but also by allowing themselves to become the bystander. I guess my path to becoming a human rights lawyer and the work that I do here in Kenya has been to put my money where my mouth is. I believe that by being committed in service to others, we can avoid or reduce the amount of suffering in the world. It’s hard to stay optimistic sometimes, but apathy is worse." },
          { name: "Kevin Dwyer ’78", media: "kevin-dwyer", location: "Belgium", quote: "At BLS, French, drama, and public declamation were all expressions of curiosity. I didn’t know then how foundational they would become. Today, I live in Belgium, teach at a university in France, and have written two fiction films in French, filmed in the Democratic Republic of Congo. Pursue your interests, go where your curiosity leads you, and, above all, persevere." },
          { name: "Larry Robinson, M.D. ’74", location: "Canada", quote: "BLS gave me the foundation I needed to thrive in medical training and, ultimately, academic medicine. My career has taken me from leadership in Physical Medicine and Rehabilitation in the United States to Canada. Today, I am a clinical professor at the University of British Columbia and live and work in Victoria, one of the most beautiful parts of the world." },
          { name: "Christina Donald ’87", media: "christina-donald", location: "Scotland", quote: "BLS gave me the courage to try new things — including moving to Scotland to pursue a Master of Philosophy in Archaeological Studies when I was nearly 30. I still remember my BLS art teacher, Mrs. Craddock, telling me, ‘The hardest thing in life is deciding what you want to do; after that, everything else is just obstacles.’" },
          { name: "Aparna Majmudar ’99", media: "aparna-majmudar", location: "Denmark", quote: "I followed my curiosity into the world of natural resource management and ultimately to Denmark, where I’ve spent 17 years working primarily on large-scale, nationally significant offshore wind projects in the UK. BLS exposed me to hard work, excellence, and deep thinking. It expanded my capacity and built an inner pillar of self-efficacy for which I am forever grateful." },
          { name: "John Davidhazy ’61", media: "john-davidhazy", location: "Hungary", quote: "I am thankful for all I learned at BLS; it provided an excellent foundation for my university and working life, much of which I spent in Europe. After the Soviets left Hungary, I returned to the country of my birth, where many relatives still lived. My links to the United States, however, have always remained strong." },
          { name: "Ronald Ellis ’70", media: "ronald-ellis", location: "Israel", quote: "My BLS education instilled in me a love of learning, studying, and thinking that I have carried throughout my career and life. I moved to Jerusalem in 2008 to live near my children and grandchildren and continued my work in vaccine and drug research and development. Now retired from industry and consulting, I serve as editor-in-chief of an international scientific journal." },
          { name: "Ellen Lee ’12", media: "ellen-lee", location: "Hong Kong", quote: "My time at BLS was an integral part of my academic journey. What I carried with me extended far beyond core subjects such as math and science: I may be based in Hong Kong, but I still carry BLS with me. It instilled in me a lifelong love of learning, a strong sense of curiosity, and a firm moral standing." },
        ],
      },
      {
        type: "stats",
        title: "Alumni Abroad",
        items: [
          { label: "Australia", value: "2" }, { label: "Austria", value: "1" }, { label: "Belgium", value: "2" }, { label: "Bolivia", value: "1" },
          { label: "Brazil", value: "2" }, { label: "Bulgaria", value: "1" }, { label: "Canada", value: "24" }, { label: "China", value: "3" },
          { label: "Denmark", value: "1" }, { label: "Dominican Republic", value: "1" }, { label: "France", value: "6" }, { label: "Germany", value: "6" },
          { label: "Greece", value: "1" }, { label: "Hong Kong", value: "5" }, { label: "Hungary", value: "1" }, { label: "Iceland", value: "1" },
          { label: "Ireland", value: "4" }, { label: "Israel", value: "19" }, { label: "Italy", value: "1" }, { label: "Japan", value: "4" },
          { label: "Kenya", value: "1" }, { label: "Latvia", value: "1" }, { label: "Lithuania", value: "2" }, { label: "Mexico", value: "1" },
          { label: "New Zealand", value: "1" }, { label: "Scotland", value: "1" }, { label: "Spain", value: "4" }, { label: "Sweden", value: "1" },
          { label: "Switzerland", value: "3" }, { label: "Uganda", value: "1" }, { label: "United Kingdom", value: "17" }, { label: "Uruguay", value: "1" },
        ],
      },
    ],
  },
  {
    slug: "the-distance-between-knowing-and-understanding",
    title: "The Distance Between Knowing & Understanding",
    kicker: "The Clough Center for Global Understanding",
    dek: "How Boston Latin School expanded education to provide a broader foundation for life.",
    section: "feature",
    pageStart: 20,
    readingMinutes: 9,
    hero: "clough-center-group",
    heroLayout: "cover",
    accent: "gold",
    body: [
      { type: "paragraph", dropCap: true, text: "Afra Nanjiba ’27 went to Rennes, France, expecting to improve her French. Then she broke her ankle." },
      {
        type: "paragraph",
        text: "The hospital visit was quick, inexpensive, and unlike anything she knew from home. She had to rely on a system she did not understand, in a language she was learning, far from her family. Nanjiba was comparing the structures beneath another culture: how people organized work, health, family, and time.",
      },
      {
        type: "paragraph",
        text: "“The way they value life is a lot different from the way we value life,” she says. “They value family meals, working hard but also time away from their desks, healthcare they can get to quickly and at low cost.”",
      },
      {
        type: "paragraph",
        text: "That is the distance the Clough Center for Global Understanding was created to cross: the space between knowing that people live differently and beginning to understand why.",
      },
      { type: "image", media: "clough-center-conversation", caption: "Afra Nanjiba discusses the trip with the benefactors who made the experience possible, Charles Clough ’60 and Robert Fallon ’65.", layout: "wide" },
      { type: "heading", text: "An Idea Takes Shape" },
      { type: "paragraph", text: "Charles “Chuck” Clough ’60 had crossed that distance many times." },
      {
        type: "paragraph",
        text: "In college, Vietnam was an enemy, known through headlines, politics, and war. Later, as diplomatic relations reopened, it became part of Clough’s travels. He recalls how quickly the hostile region of his earlier broad perception became a welcoming land of individuals to him. “The first thing you find out,” he says, “is that they’re as smart as you are — and could well be more so.”",
      },
      {
        type: "paragraph",
        text: "Clough built a career in global finance before founding Clough Capital Partners in 2000. His work required him to test conventional wisdom against what his team could learn on the ground.",
      },
      {
        type: "paragraph",
        text: "The work made Clough a natural participant when Boston Latin School began a strategic planning process in 2012. How should a centuries-old public school prepare students for a world in which economies, politics, science, culture, and conflict increasingly crossed national borders?",
      },
      { type: "heading", text: "Forging Paths Into the World" },
      {
        type: "paragraph",
        text: "Robert “Ro” Fallon ’65 came to appreciate the value of seeing the world in a different way. When Boston Latin School began imagining what global understanding might become, Fallon already knew an organization capable of delivering it. Through his leadership at the Council on International Educational Exchange (CIEE), he had helped build study-abroad experiences for college students. He connected BLS with CIEE, giving the Clough Center another pathway into the world.",
      },
      {
        type: "paragraph",
        text: "His father was a Boston police officer. His classmates’ fathers included firefighters and immigrants. The school gathered students whose lives looked different, expecting the same seriousness from all. “We all had one thing in common,” Fallon says. “We all had a desire to succeed and a willingness to work hard to try and prove ourselves.”",
      },
      {
        type: "paragraph",
        text: "He calls Boston Latin School “an absolute slingshot.” It propelled him into the Peace Corps in Samoa and then into 31 years of international banking across Asia. As chairman of CIEE, he helped develop what became the Global Navigator Program, extending study abroad to high school students.",
      },
      { type: "heading", text: "Making an Idea Real" },
      {
        type: "paragraph",
        text: "The BLS strategic planning process produced several initiatives, the largest of them the Center for Global Understanding. The Prima Perpetua campaign (2012–2018) was designed to realize those initiatives. Clough and his wife Gloria made the campaign’s lead $5 million gift, enabling the Clough Center for Global Understanding to take root.",
      },
      {
        type: "paragraph",
        text: "In 2014, BLS Headmaster Dr. Lynne Mooney Teta ’86, P’19 asked Thomas Kennelly P’14,’16,’16, program director of history, to partner with the BLSA to take on that project. Together, Kennelly and the BLSA coordinate programs, manage the center’s budget, build relationships, connect with faculty, and guide students toward opportunities.",
      },
      {
        type: "pullquote",
        text: "The trip is only the visible part. The real work is helping students connect those experiences to the way they think, learn, serve, and understand the world long after they come home.",
        attribution: "Thomas Kennelly, program director of history",
      },
      {
        type: "paragraph",
        text: "Today that program thrives, enabling a French teacher to take a class to Quebec; a classics teacher to spend a summer on an archaeological dig; a science educator to organize a field trip to Costa Rica; and Facing History students to take an annual trip to Eastern Europe.",
      },
      {
        type: "paragraph",
        text: "The BLSA supplied the institutional bridge. It helped carry the center from strategic plan to funded program, coordinated the partnership with CIEE, stewarded philanthropy, and sustained the relationship between the school’s ambitions and the resources required to realize them. When Fallon introduced CIEE to Boston Latin School, the BLSA helped open the exchange programs to students. Today Fallon and CIEE provide generous scholarship support supplemented by the Clough Center.",
      },
      { type: "heading", text: "What Students Bring Home" },
      {
        type: "paragraph",
        text: "For Nanjiba, the result was not an abstract lesson in global citizenship. It was a series of small disruptions. She traveled alone, living four weeks in France with a French-Moroccan host family. She credits Latin School with making her “feel safe about being curious.” Nanjiba returned home with new questions about the life she hopes to live.",
      },
      { type: "heading", text: "What a Stranger Can Teach" },
      {
        type: "paragraph",
        text: "At Versailles, José Mari Antonio ’27 sat beside a stranger and discovered how quickly distance can disappear. François was about 70. His wife had recently died. Antonio, in Paris to study French, was practicing by starting conversations with strangers. François told him about Sundays.",
      },
      {
        type: "paragraph",
        text: "He and his wife had spent them at the library, reading for hours. Now he went alone. Each Sunday he tried to finish a book because, as Antonio remembers, “he wanted to learn ‘any word, any piece of literature from the world’ before the end of his life.”",
      },
      {
        type: "paragraph",
        text: "Antonio knew something about that hunger to learn. As a child, his mother had required him to read 50 pages a day, learn five new words, and write a summary. What began as a requirement had become a love of reading. The assignment was no longer about practicing French. A teenager from Boston and a widower in Versailles recognized something in each other.",
      },
      { type: "pullquote", text: "We came from entirely different worlds, but we both kind of found that connection for curiosity.", attribution: "José Mari Antonio ’27" },
      { type: "image", media: "clough-center-dialogue", layout: "wide" },
      { type: "heading", text: "What Came Home" },
      {
        type: "paragraph",
        text: "Shivani Beepath ’29 went to Rome expecting to learn Italian. But some of the education happened after class was over. There, dinner with her host family came much later than she was accustomed to. “We always went outside and did a walk around the neighborhood,” Shivani says.",
      },
      {
        type: "paragraph",
        text: "At Campo de’ Fiori, she spoke Italian with vendors, asking about prices, and realized she no longer felt quite like someone passing through. “I was living in the shoes of a local for a month,” she says. “And that’s when it really clicked for me.”",
      },
      {
        type: "paragraph",
        text: "But perhaps the more interesting exchange happened at home. Her host siblings, Elena, 15, and Andrea, 16, would come into her room to play games. Shivani practiced Italian with them; they practiced English with her. One night, after the others had gone to bed, her host mother told Shivani how naturally she had become part of the family. “I was making an impact in their lives while they were making an impact in mine,” Shivani says.",
      },
      { type: "paragraph", text: "The day after Shivani returned to Roslindale, she finished dinner and made a suggestion to her mother: Maybe they should go for a walk." },
      { type: "heading", text: "The Education Continues" },
      {
        type: "paragraph",
        text: "When the conversation turns to education, Chuck Clough returns to habits of mind. Clough laughs when describing how he eventually realized that what teachers had mistaken in him for laziness was undiagnosed attention deficit disorder. To cope, he would read several books at once, drifting among them as his attention shifted; it was an accommodation before he knew he needed one. What mattered was not the diagnosis — it was the habit.",
      },
      {
        type: "paragraph",
        text: "Boston Latin School had taught him something deeper than any one subject: how to keep learning. “I read voluntarily,” he says. “Just for the sake of reading. We’re always learning. I don’t know if a BLS education ever becomes complete.”",
      },
      {
        type: "paragraph",
        text: "For nearly four centuries, Boston Latin School has prepared young people to leave its classrooms. The Clough Center advances their opportunities to see the world yet to come. Learning ends with a lesson. Education does not.",
      },
    ],
  },
  {
    slug: "a-life-of-better-questions",
    title: "A Life of Better Questions",
    subject: "Dr. Deepak L. Bhatt ’85",
    kicker: "Alumni Profile",
    dek: "Dr. Deepak L. Bhatt has spent his career widening the reach of medicine, from one patient, to a clinical trial, to generations of physicians, to the systems that care for millions.",
    section: "feature",
    pageStart: 24,
    readingMinutes: 7,
    hero: "deepak-bhatt-library",
    heroLayout: "portrait",
    accent: "violet",
    isFeature: true,
    body: [
      { type: "paragraph", text: "The habit beneath each expansion began with a willingness to question the first answer." },
      { type: "heading", text: "The Immediate Diagnosis" },
      { type: "paragraph", dropCap: true, text: "The first doctor sent him home." },
      {
        type: "paragraph",
        text: "Deepak Bhatt was in second or third grade, he remembers, when a severe stomachache brought him to Kennedy Memorial Hospital for Children (now Franciscan Children’s) in Brighton. An intern decided it was stomach flu. Bhatt’s mother, who had taught high school science in India, wondered whether someone should draw blood and check his white blood cell count. Still, the family deferred to the doctor and went home.",
      },
      {
        type: "paragraph",
        text: "Bhatt’s condition grew worse. Within days, he was delirious, his fever reaching what he remembers as 108 degrees. When his parents brought him back, doctors discovered a ruptured appendix and sepsis. A surgeon drove through a Boston blizzard and operated, saving his life.",
      },
      {
        type: "paragraph",
        text: "It would be easy to imagine the experience producing fear or distrust. Bhatt remembers something else. During the weeks he spent recovering in a room shared with other children, he watched physicians and nurses care for people at their most vulnerable. “I thought, ‘Wow, these people are incredible,’” he says. “They’re really caring. They’re really saving lives.” Medicine entered his imagination not as an abstraction, but as an act performed by people willing to show up when the first answer had been wrong.",
      },
      { type: "heading", text: "A Gateway School" },
      {
        type: "paragraph",
        text: "Born in India, Bhatt came to the United States as a baby when his father received a Ford Foundation grant to pursue a doctorate in linguistics at the University of Wisconsin-Madison. His father’s academic career moved the family through Michigan, Minnesota, and Ohio before a professorship at Boston University brought them to Boston.",
      },
      {
        type: "paragraph",
        text: "At the Thomas A. Edison Middle School in Brighton, teachers urged promising sixth-grader Bhatt to take the exam school entrance test. His score made him eligible for Boston Latin School. “It was really viewed as an incredible gateway,” he says. “And I found that, in fact, to be true.”",
      },
      { type: "pullquote", text: "It taught me a love of lifelong learning. It taught me that knowledge evolves and isn’t static.", attribution: "Dr. Deepak L. Bhatt ’85" },
      {
        type: "paragraph",
        text: "One of his medical professors later greeted a new class with a warning: “Half of what we teach you will turn out to be wrong; we simply do not know which half.” BLS had required Bhatt to read widely, synthesize quickly, and engage beyond the subjects he expected to use in a career. He remembers summer reading lists, including George Eliot’s Middlemarch, that seemed unfair when friends elsewhere had no homework and whose practical purpose he could not yet see.",
      },
      { type: "heading", text: "Make Your Case" },
      {
        type: "paragraph",
        text: "“It was okay if someone disagreed with your viewpoint,” he says of BLS, “but make your case, and don’t make your case with ad hominem attacks. Make your case with facts and present them in a cogent way.”",
      },
      {
        type: "paragraph",
        text: "Alongside the debates, Bhatt remembers teachers whose interests and relationships extended beyond their lessons. Mr. Akeson’s biology class helped build the scientific foundation for medicine; he also kept a beehive on the roof. Physics with Mr. Woodworth trained Bhatt in the scientific method he would later use as an investigator. In Mr. Tarpey’s English classroom, former students returned to say hello or thank you. Bhatt eventually did the same.",
      },
      {
        type: "gallery",
        items: [
          { media: "deepak-bhatt-colleagues", caption: "Bhatt with colleagues." },
          { media: "bhatt-family-liber-actorum", caption: "Wife Shanthala and son Raj reading the 1985 Liber Actorum while visiting BLS." },
        ],
      },
      { type: "heading", text: "From Bench to Bedside" },
      {
        type: "paragraph",
        text: "At MIT, he imagined a future in cancer research and studied with his advisor, Dr. Robert A. Weinberg, the scientist credited with discovering the first human oncogene. Bhatt once asked Weinberg why he did the work. He expected an answer about curing cancer. Weinberg spoke instead about the beauty and elegance of science.",
      },
      {
        type: "paragraph",
        text: "Bhatt admired the honesty; he was also unsettled by it. Unlike Weinberg, Bhatt wanted discovery to arrive close enough to the patient that he could see its effect. He began moving from basic science toward clinical research, where a trial of a new drug, device, or strategy might change patient care within years rather than decades. “Being a physician has changed the questions I ask as a researcher,” he says.",
      },
      { type: "heading", text: "Beyond Cardiology" },
      {
        type: "paragraph",
        text: "Although known for cardiology and vascular medicine, Bhatt has pursued questions involving diabetes, obesity, kidney disease, and heart failure. He helped design the landmark STAMPEDE randomized trial comparing bariatric surgery with intensive medical therapy for Type 2 diabetes. He has led or co-led major trials testing antiplatelet drugs, cardiovascular prevention strategies, and treatments for patients whose diabetes places the heart and kidneys at risk.",
      },
      {
        type: "paragraph",
        text: "For all the questions Bhatt has helped answer, one remains insistently unfinished. Cardiology has become remarkably effective at treating a heart attack at the hospital. But many die before reaching the emergency room. Bhatt wants a reliable way to identify those people first, to screen for a future heart attack with something approaching the evidence behind colonoscopy, and intervene before a crisis.",
      },
      {
        type: "paragraph",
        text: "“Hopefully, before I’m all done,” he says, “I may make a dent in that really common, important problem: how to prevent a heart attack before it happens.”",
      },
      { type: "image", media: "deepak-bhatt-white-coat", layout: "portrait" },
      {
        type: "paragraph",
        text: "Bhatt’s life could look like a nearly uninterrupted sequence of correct answers. Up close, the story is different: A mother questions a diagnosis, a scientist’s answer redirects a young researcher, a teacher’s former students keep returning, and a clinical trial defeats an attractive theory.",
      },
      {
        type: "paragraph",
        text: "Bhatt’s advice to today’s BLS students grows from those revisions: Do not dismiss what seems irrelevant simply because its future use is invisible. Learn the Latin, read the long novel, engage in the debate, and absorb what you can. “You don’t know what you don’t know,” he says.",
      },
      {
        type: "paragraph",
        text: "That is not a warning against confidence. It is an argument for keeping confidence porous, leaving room open for the next fact, the next person, the next question.",
      },
      {
        type: "timeline",
        title: "A Career of Expanding Questions",
        items: [
          { period: "1979–1985", label: "Boston Latin School" },
          { period: "1985–1989", label: "Massachusetts Institute of Technology" },
          { period: "1989–1996", label: "Cornell Medical School & Penn Medicine" },
          { period: "1996–2008", label: "Cleveland Clinic" },
          { period: "2007–2008", label: "Harvard Chan School of Public Health" },
          { period: "2008–2013", label: "VA Boston" },
          { period: "2013–2022", label: "Brigham and Women’s / Harvard Medical School" },
          { period: "2021–2024", label: "Oxford Saïd Business School" },
          { period: "2022–present", label: "Mount Sinai Health System and Icahn School of Medicine at Mount Sinai" },
          { period: "Today", label: "Still asking" },
        ],
      },
    ],
  },
  {
    slug: "a-larger-world",
    title: "A Larger World",
    subject: "Stefan Fontin ’27",
    kicker: "Student Life",
    dek: "Ever curious, Stefan Fontin ’27 keeps expanding his ideas with questions — to his teachers, his parents, and the world.",
    section: "feature",
    pageStart: 28,
    readingMinutes: 4,
    hero: "stefan-fontin-portrait",
    heroLayout: "portrait",
    accent: "gold",
    body: [
      {
        type: "paragraph",
        dropCap: true,
        text: "The questions are not attached to an assignment. He asks because he wants to know, and because he believes curiosity becomes a habit through use.",
      },
      {
        type: "pullquote",
        text: "If you’re willing to ask questions about something you won’t remember in a week’s time, it’s going to be very easy to ask questions about things that change lifetimes — change your lifetime.",
        attribution: "Stefan Fontin ’27",
      },
      {
        type: "paragraph",
        text: "One of his biggest surprises was everyone else. He came from a small charter school where most students had similar backgrounds. At BLS, classmates brought different cultures, identities, and experiences into the same room. “Being able to talk to different people that have lived different lives has helped me become, I guess, more perceptive of different people’s identities and ways of thinking,” he says.",
      },
      {
        type: "paragraph",
        text: "Fontin enrolled in Facing History and Ourselves almost by chance, looking for an elective. The course became one of his favorites because it combined history with a question about human behavior: How do people come to commit acts that otherwise seem impossible to understand?",
      },
      {
        type: "paragraph",
        text: "He follows related questions beyond the classroom. As treasurer of Students Advocating Solutions for Mass & Cass, Fontin helps organize meetings with city councilors and community organizations addressing homelessness. The group has spoken with policymakers and healthcare professionals about problems for which no single person, or field, holds the answer.",
      },
      { type: "image", media: "stefan-fontin-court", layout: "wide" },
      {
        type: "paragraph",
        text: "Over the summer, he worked at NeighborHealth in Boston’s South End as a Seevak Human Rights and Social Justice Fellow. He interned with NeighborHealth’s Neighborhood PACE, the Program of All-Inclusive Care for the Elderly, which coordinates medical care and support services to help older adults remain in their homes and communities. He met with several pharmacy team members across different NeighborHealth clinics to gain insights into pharmacy practice and healthcare.",
      },
      {
        type: "paragraph",
        text: "Interested in pharmaceutical sciences and biomedicine, Stefan hopes to research new medicines and drug therapies while learning how people with different roles in the drug development process work toward a common purpose.",
      },
      {
        type: "paragraph",
        text: "His inquiries continue at home. His father was born in Haiti, and conversations with his parents about Haitian history, language, independence, and struggle can last two or three hours. Fontin understands Haitian Creole more fluently than he speaks it. Asking questions, he says, gives him a fuller grasp of where he and his family come from.",
      },
      {
        type: "paragraph",
        text: "His interests — chemistry, history, basketball, and double bass — connect through his appetite for finding out. He notices that same range in his guidance counselor, Mr. Etienne, who is also his basketball coach. Watching him move between two demanding roles has made Fontin think about adaptability and the many ways one person can contribute.",
      },
      {
        type: "paragraph",
        text: "The larger world Fontin has encountered at BLS is not simply more diverse than the one he knew before. It is full of lives he has not lived, work he has not tried, and subjects he may never study formally. He has learned that none of those are reasons not to ask questions.",
      },
    ],
  },
  {
    slug: "the-questions-that-stay-with-you",
    title: "The Questions That Stay With You",
    subject: "Shawna Sinnott ’06",
    kicker: "Alumna Profile",
    dek: "Having built a career confronting questions without easy answers, Shawna Sinnott ’06 draws on habits of mind formed at Boston Latin School to know when to keep asking and when it is time to act.",
    section: "feature",
    pageStart: 30,
    readingMinutes: 9,
    hero: "sinnott-father-daughter",
    heroLayout: "split",
    accent: "violet",
    isFeature: true,
    body: [
      {
        type: "paragraph",
        dropCap: true,
        text: "Shawna Sinnott remembers exactly where she was on September 11, 2001: class V, Mr. Martin’s U.S. history class, watching an ordinary school day rearrange itself into history. She was not, by then, a stranger to service. Her father, William F. Sinnott ’75, P’06,’09, served 32 years in the U.S. Marine Corps and deployed as a Marine Corps Reserve Colonel on an active-duty tour to Bosnia. By the time she reached high school, he had deployed again, to Iraq. She grew up watching two wars unfold from the outside, with a person she deeply loved serving in both.",
      },
      {
        type: "paragraph",
        text: "What September 11 did was change the scale of her questions. What causes people to choose violence? Why do conflicts endure beyond the generations that start them? What, if anything, actually prevents them? The questions stayed with her after the news cycle moved on. Two decades later, they still organize the way she thinks.",
      },
      {
        type: "paragraph",
        text: "Today, 16 years into her Marine Corps career, Sinnott serves as a strategist in a joint assignment at the Pentagon and can say little publicly about it.",
      },
      {
        type: "paragraph",
        text: "She resists narrating her career as a straight line. Looking back, she sees a series of questions, pursued one after another, about people, decisions, the histories that shape them, and the ideas that remain after the events that produced them.",
      },
      { type: "heading", text: "A Habit of Mind" },
      {
        type: "paragraph",
        text: "Ask Sinnott what she inherited from her parents, and she doesn’t reach first for a lesson — instead she reaches for a habit. “The perspective on service is something that not everyone gets to grow up with,” she says. It’s the idea that what you’re doing matters beyond yourself, that the point isn’t your own profit or benefit. Her father lived that. So did her mother. “I thought everyone grew up like that,” she says. “And that certainly wasn’t the case.”",
      },
      {
        type: "paragraph",
        text: "She still measures decisions against it. “Whenever I’m thinking about a decision I would make, or how I would approach something, I think, ‘How would my mom or dad do this?’” she says. “They are the ones who are kind of that guiding light when it comes to service and the character that comes with that.”",
      },
      { type: "image", media: "sinnott-harvard-graduation", caption: "Graduating from Harvard University with parents Sharon and Bill.", layout: "inline" },
      { type: "heading", text: "How to Think" },
      {
        type: "paragraph",
        text: "Ask Sinnott what Boston Latin School gave her, and the answer isn’t teachers or transcripts. It’s a way of thinking. “I always root any reflections on how I think about the world to the formative experience of a Latin School education,” she says.",
      },
      {
        type: "paragraph",
        text: "What that education gave her, in her account, wasn’t a set of conclusions but a method. The classical curriculum was delivered in a way that was never dogma, never a template, only a way of examining how the present had come to be. “I never felt like there was anyone limiting me about how I approached my academics at Latin School,” she says. “Socratic debate was encouraged.”",
      },
      {
        type: "paragraph",
        text: "Reading Homer or Caesar was never simply translation, in her telling; it was training in motive, context, and consequence. She still remembers declamation. Decades later, she can recite passages of Henry V on command, and has, more than once, at formal Marine Corps gatherings. “Memorization works,” she says. “Memorization is important.”",
      },
      {
        type: "paragraph",
        text: "That kind of inquiry extended beyond the traditional curriculum. In Facing History and Ourselves, Sinnott used history to ask larger questions about human behavior: identity and belonging, bias and injustice, individual choices, and their consequences. Her experience included traveling through Eastern Europe to study the devastations wrought by World War II.",
      },
      {
        type: "paragraph",
        text: "The breadth of the BLS curriculum struck her only later. “We were able to sift through the Gallic Wars and the Iliad, the Peloponnesian Wars, the Republic, as high schoolers,” she says. “That is not normal.”",
      },
      {
        type: "paragraph",
        text: "What she didn’t fully see at the time was the discipline running underneath the curriculum. “No matter what your objective is and when you have to get it done, Latin School taught me that you will get it done,” she says. “If school starts in six hours, you’ve got five hours and fifty-nine minutes to get it done.” It’s a skill, she says, that shows itself under real pressure: academic, physical, or, later, operational, where “life and death actually is on the line.”",
      },
      { type: "heading", text: "A Discipline of Her Own Making" },
      {
        type: "paragraph",
        text: "Sinnott had wanted to be a Marine since she was seven. She arrived at Harvard already committed to Marine Corps ROTC, assuming she’d major in classics, a natural extension of the classes she loved at BLS. Then, early on, she took a course called Understanding Terrorism, taught by Dr. Jessica Eve Stern and Dr. Louise Mary Richardson, whom she calls “legends in the field,” and her plans changed.",
      },
      {
        type: "paragraph",
        text: "The course convinced her that the questions she cared about didn’t live inside a single discipline. So she proposed her own, an interdisciplinary concentration examining the environmental and social-psychological factors that draw individuals and groups toward terrorism, unusual enough that the university had to approve it specially. “I knew it would be a waste of my Harvard experience if I weren’t able to leverage the intellectual capital around me to bring that to the Marine Corps,” she says.",
      },
      { type: "image", media: "sinnott-farish-jenkins", caption: "Sinnott with Professor Farish Jenkins.", layout: "wide" },
      {
        type: "paragraph",
        text: "She was commissioned as a Marine Corps intelligence officer and kept studying while she served, earning a Master of Letters from the University of St. Andrews in terrorism and political violence. Her operational deployments have taken her to Afghanistan, the Arabian Gulf, and East Africa. When the Marine Corps strategist program funded her graduate study at Stanford in exchange for strategic-level service afterward, she pursued a Master of Arts and a Ph.D. there. Her dissertation shifted toward the Pacific, following the Corps’ own strategic pivot. While at Stanford, she also co-founded the Irregular Warfare Initiative, created to bridge the gap between scholars and practitioners working on irregular warfare.",
      },
      {
        type: "paragraph",
        text: "Sixteen years in, she is on the retirement track now, a milestone her younger self, who once planned to leave for the reserves and law school, would not have predicted. “I wouldn’t change a thing about it,” she says.",
      },
      {
        type: "paragraph",
        text: "The stereotype of military life is certainty. Her experience of it was closer to the opposite. “I can’t think of any instance where curiosity slowed me down,” she says. “One of the big secrets of the Marine Corps is that being a nerd is cool, in the same way it is at Latin School.”",
      },
      {
        type: "paragraph",
        text: "But there is a point where inquiry has to yield to action. Sinnott describes the “70 percent solution”: More information is nearly always available, but waiting for certainty carries its own cost. “There’s a certain type of discipline and restraint to get yourself to say, ‘Okay, I need to be comfortable with this,’” she says. Being comfortable, stopping at 70 percent, she says, requires being comfortable with failure, a lesson Latin School had already taught her.",
      },
      { type: "heading", text: "What Doesn’t Change" },
      {
        type: "paragraph",
        text: "Ask Sinnott what Boston Latin School left her with, and she doesn’t talk about grades or accolades. She reaches for failure. “Failure was not something that would end your opportunities,” she says. “It was something you redirected from. You don’t know your limit if you don’t push past failure.”",
      },
      {
        type: "paragraph",
        text: "She segues that thought into talk about the Constitution: Five signers of the Declaration of Independence attended Boston Latin School; Benjamin Franklin, one of the five, also signed the U.S. Constitution. “I swear an oath to the Constitution every time I promote,” Sinnott says. “I think it’s that linkage that makes you feel committed to these ideals that necessitate curiosity and critical thinking.” She pauses. “They pushed the limits.”",
      },
      {
        type: "paragraph",
        text: "The Founders interest her for the same reason the ancient Greeks first did back at Boston Latin School: people working from imperfect information, arguing their way toward positions no one had tried before. “I’ve had to step back and think, if other people have different perspectives, why is that?” she says. “At Latin School there was a wealth of different perspectives. That’s one of the biggest values of it.”",
      },
      {
        type: "pullquote",
        text: "If you’re ever in the position where you do realize you’re the smartest person in the room, you’re doing something wrong.",
        attribution: "Lt. Col. Shawna Sinnott ’06",
      },
      {
        type: "paragraph",
        text: "Doctorate in hand, she says she’s more aware of what she doesn’t know than what she does. She says she wasn’t the smartest student at Latin School, and says she relished it. “Confidence is good,” she says, “but ego will get you in trouble.”",
      },
      {
        type: "paragraph",
        text: "At home, Sinnott and her husband, Alex, whom she met in college and who she says, is “a big part of why I’m still in the Marine Corps,” are raising four young children. The two share an undergraduate secondary field in Celtic languages and literatures, and the interest never really left: Irish mythology still comes up at the dinner table, and their children do Scottish dance. She’s even planned a trip to Ireland she’s holding as a surprise for her kids.",
      },
      {
        type: "paragraph",
        text: "Considering her children for a moment, she laughs. “My kids are the most curious people I know,” she says. “When they want to know something, I think, ‘Why haven’t I thought about this before?’” The questions themselves may have changed, but they’ve never stopped.",
      },
      {
        type: "gallery",
        items: [
          { media: "sinnott-harvard-stadium", caption: "Sinnott with husband Alex Spisak on the field at Harvard Stadium." },
          { media: "sinnott-family-beach", caption: "Sinnott with her family. Photo: Meredith Abernathy / Beach Photo." },
        ],
      },
      {
        type: "list",
        title: "How to Decide Without Knowing Everything",
        intro: "A strategist’s work often requires acting before every answer is available. These are the habits Sinnott describes when she talks about thinking through difficult problems.",
        style: "numbered",
        items: [
          { term: "Question the First Answer", detail: "Different perspectives are not necessarily obstacles to a decision. Sinnott wants to understand the experiences and assumptions that produced them." },
          { term: "Look for What You’re Missing", detail: "“If you’re ever in the position where you do realize you’re the smartest person in the room, you’re doing something wrong.”" },
          { term: "Test the Argument", detail: "At BLS, Socratic debate meant examining evidence, challenging assumptions, and defending a position rather than simply repeating one." },
          { term: "Get Comfortable with Incomplete Information", detail: "Sinnott describes the “70 percent solution”: At some point, continuing to gather information can become an obstacle to acting." },
          { term: "Make the Call", detail: "“There’s a certain type of discipline and restraint to get yourself to say, ‘Okay, I need to be comfortable with this.’”" },
          { term: "Let Failure Give You Information", detail: "“You don’t know your limit if you don’t push past failure.”" },
        ],
      },
    ],
  },
  {
    slug: "a-weekend-of-returns",
    title: "A Weekend of Returns",
    kicker: "Reunion Weekend",
    dek: "Alumni came back this year not just to remember, but to ask what’s changed at Latin School, and what’s become of the people they once sat beside.",
    section: "photo-essay",
    pageStart: 34,
    readingMinutes: 2,
    hero: "reunion-weekend-celebration",
    heroLayout: "cover",
    body: [
      {
        type: "paragraph",
        dropCap: true,
        text: "From a Friday spent inside the school, to a 50th anniversary celebration of women graduates at BLS, to Academic Insights of students, to evening gatherings held around the city, the weekend gave each class its own way to reconnect. These images capture that curiosity in motion.",
      },
      {
        type: "gallery",
        items: [
          { media: "reunion-weekend-cheer" },
          { media: "reunion-weekend-greeting" },
          { media: "reunion-weekend-50-years-of-women", caption: "Celebrating 50 years of women graduates at BLS." },
          { media: "reunion-weekend-friends" },
          { media: "reunion-weekend-saxophone" },
          { media: "reunion-weekend-luncheon" },
          { media: "reunion-weekend-pair" },
          { media: "reunion-weekend-class-photo" },
          { media: "reunion-weekend-audience" },
          { media: "reunion-weekend-tables" },
          { media: "reunion-weekend-reception" },
          { media: "reunion-weekend-group" },
        ],
      },
    ],
  },
  {
    slug: "five-questions-with-jack-owens",
    title: "5 Questions with Jack Owens ’03",
    subject: "Leven ’55 Director of Athletics",
    kicker: "Athletics",
    dek: "Hundreds of students now compete on 59 teams across 30 sports. The school’s inaugural full-time Michael A. Leven ’55 Director of Athletics on what the field reveals.",
    section: "department",
    pageStart: 36,
    readingMinutes: 4,
    hero: "jack-owens",
    heroLayout: "split",
    body: [
      {
        type: "qa",
        question: "You played hockey and baseball at Boston Latin School and captained the baseball team in Class I. Looking at today’s student-athletes, what do you recognize from your own years here?",
        answer: [
          "I see the resilience, toughness, and grit of our student-athletes. Many of the logistical issues we had to face still persist today regarding a lack of facilities on campus and transportation. Our kids fight through those obstacles and continue to succeed.",
          "The biggest change over the last 20-plus years is the incredible support the students have for each other across sports. Athletes come to games to support other student-athletes. It makes playing against us very difficult and creates a great atmosphere.",
        ],
      },
      {
        type: "qa",
        question: "You worked first as a coach and adaptive physical education teacher, then became the school’s inaugural full-time Michael A. Leven ’55 Director of Athletics. What made you want to lead the whole program?",
        answer: [
          "My experience as a student-athlete. I played multiple sports and was given the resources and motivation to succeed. It goes back to the type of person BLS creates. You learn about dedication, determination, and the value of hard work. That is what I wanted to bring back to BLS athletics. We can develop young men and women of high moral value and character while competing and succeeding at the highest level.",
        ],
      },
      {
        type: "qa",
        question: "Hundreds of students now compete on 59 teams across 30 sports. From your vantage point, what can you learn about a student on a field, court, or track that might never become visible in a classroom?",
        answer: [
          "We have student-athletes who do not speak much or express a great deal of emotion in the classroom but are rock-star competitors when the lights come on. Athletics presents an opportunity to unleash a drive with a greater sense of passion.",
        ],
      },
      {
        type: "qa",
        question: "Your job requires you to see beyond wins and championships: to coaches, facilities, access, wellness, transportation, and belonging. Where have you had to challenge your own assumptions about what a successful athletics program should be?",
        answer: [
          "I try to create a positive atmosphere while promoting character development and growth. We are committed to winning and achieving high levels of success, byproducts of preparation, and commitment to being the best representation of Latin School at all times.",
        ],
      },
      {
        type: "qa",
        question: "You have spent years watching Boston Latin School students test themselves, recover, adapt, and surprise you. What are they still teaching you?",
        answer: [
          "What will always amaze me is the versatility of our students. They are so well rounded, whether it is excellence in the classroom, athletics, arts, music, you name it. BLS students do not simply rise to the occasion but perform exceptionally because they train and study hard and rely on that preparation to succeed.",
        ],
      },
    ],
  },
  {
    slug: "what-they-passed-on",
    title: "What They Passed On",
    kicker: "Educators Who Came Home",
    dek: "Before they became Boston Latin School educators, they were BLS students themselves. We asked them about the teachers who awakened an interest, saw something in them, or showed them a way of learning — and living — that they still carry into their own classrooms.",
    section: "department",
    pageStart: 37,
    readingMinutes: 5,
    hero: "maxx-rainey-pierre-physics",
    heroLayout: "typographic",
    body: [
      {
        type: "profiles",
        items: [
          { name: "Koriana Lewis Bradford ’02, P’28,’30", media: "koriana-lewis-bradford", quote: "Mr. Bennie Myers took us on a historic journey beyond the narrative of Black resilience through slavery. I learned that one of the oldest fossils, Australopithecus, was discovered in Ethiopia and ancient Kemet (Egypt) flourished before the Greek invasion. His lessons piqued my curiosity, instilling pride. Seeing an educator who looked like me mattered in a school where I often struggled to feel represented. He empowered me, reminding me that I belonged." },
          { name: "Rachel Kelly ’13", media: "rachel-kelly", quote: "My senior year, I had Mr. Aaron Osowiecki P’22 twice a day; he was both my physics and environmental science teacher. Mr. O’s teaching style was unlike any I encountered. When I asked him a question, he would ask me one in return. He taught me how to evaluate my own understanding and forced me to reckon with what true learning is. It has been great coming back as coworkers, sharing our practices, and continuing to teach and learn together." },
          { name: "Samson Luu ’07", media: "samson-luu", quote: "After graduating from Boston College in 2011 without a clear career path, I returned to see my former counselor, Ms. Elaine Sylvester ’90. I asked about her work and what inspired her to show up each day. Soon after, I began applying to graduate programs in school counseling. That conversation changed my life. Today, I have the rare privilege of working alongside my former counselor — and continuing to learn from one of the best." },
          { name: "Alyssa (Sarkis) Cronin ’10", media: "alyssa-sarkis-cronin", quote: "Mr. Jonathan Mulhern ’98, my English teacher, cared about us beyond the classroom, showing me how personal connections can motivate students to succeed. At the end of senior year, he signed my class T-shirt, ‘I’ll see you in four years,’ knowing I wanted to come back and teach. Four years later, I did. He was my supervisor and mentor and encouraged me toward administration. His belief in me as a teenager — and later as an educator — directly shaped who I am today." },
          { name: "Sherry Lewis-da Ponte ’88", media: "sherry-lewis-da-ponte", quote: "Mrs. Cornelia A. Kelley H’44 was my sixie-year Latin teacher. From the first day, she intrigued me: precise, exacting, meticulous in her instruction, taking notes on yellow lined paper. When I became a Latin teacher, I emulated many of the same things she had done, down to the yellow lined paper. She gifted me a packet of it, which I keep in my office to this day. Her impression as a woman of purpose and seriousness shaped my own comportment and approach to education." },
          { name: "Ellen Moy-Maneikis ’78, P’03,’05,’07", media: "ellen-moy-maneikis", quote: "Mrs. Virginia Partridge encouraged me toward nursing and even urged me, while I was still in college, to give back by mentoring younger BLS students. She got me through a lot of my days because she was consistently ‘there’ for me. She was one of the few people who really showed how much she cared, and she was also one person who showed me her own human side by being humorous with me all the time." },
        ],
      },
      { type: "image", media: "maxx-rainey-pierre-physics", caption: "Physics student Maxx Rainey Pierre ’29.", layout: "full" },
    ],
  },
];
