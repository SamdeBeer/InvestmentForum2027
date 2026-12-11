/* =========================================================
   THE INVESTMENT FORUM 2027 — site.js
   -----------------------------------------------------------
   EDIT THESE TWO BLOCKS. Everything below them is machinery.
   ========================================================= */

/* ---------- 1. REGISTRATION LINK -------------------------
   Paste the live registration URL between the quotes, e.g.
       const REGISTER_URL = "https://register.example.com";
   Every REGISTER NOW button on the page updates at once.

   Leave it EMPTY ("") and the buttons switch to a holding
   state reading REGISTRATION_SOON below — greyed out and
   not clickable, so nothing looks broken before the
   registration system is ready.                            */
const REGISTER_URL     = "https://register.thecollaborative.co.za/investment-forum/";
const REGISTRATION_SOON = "Registration Opens Soon";

/* ---------- 2. SPEAKERS --------------------------
   Drop headshots into  assets/speakers/  and reference the
   filename in `photo`. Leave photo as "" for a placeholder.
   Blue-graded cut-outs on a transparent background work best
   (about 800 x 1000px, figure standing on the bottom edge).

   In `bio`:  blank line = new paragraph
              [text](https://url) = link

   Order does not matter — the site sorts speakers alphabetically
   by surname automatically, so just add new people at the end.  */
const SPEAKERS = [
  {
    name:    "Annika Larsen",
    role:    "Broadcast Journalist",
    company: "",
    photo:   "annika-larsen.webp",
    bio:     `Annika is an award winning broadcast journalist based in South Africa. With a career in journalism spanning 25 years, she has been a live 24 hour breaking news tv reporter and anchor on the 8pm news for eNCA. Annika initially worked in radio as a reporter at Eyewitness News for 702 and Cape Talk, before moving into television in 2005.

She has enjoyed positions as a presenter both at Carte Blanche and currently has her own show called, 'My Guest Tonight with Annika Larsen'. This programme is broadcast across both eTV and eNCA and has featured guests including Chief Justice Raymond Zondo, SARB Governor Lesetja Kganyago, Caster Semenya and former Eskom CEO, Andre de Ruyter.

Outside of her broadcasting career, Annika is a Fellow of the prestigious USA State Department International Leadership Programme for emerging Foreign Leaders, as well as a Fellow of Duke University NC. She has served on the Executive Committee of Parliament's Press Gallery Association. Beyond these roles, Annika regularly hosts and moderates discussions in the corporate and NGO sectors and trains business leaders on how to interface effectively with the media.`
  },
  {
    name:    "Anton du Plessis",
    role:    "Chief Executive Officer",
    company: "Business Against Crime South Africa",
    photo:   "anton-du-plessis.webp",
    bio:     `Anton du Plessis is CEO of Business Against Crime South Africa and a globally recognised criminal justice and prosecutorial reform leader. A former Deputy National Director of Public Prosecutions, he has held senior executive roles in South Africa's National Prosecuting Authority, the United Nations, and the Institute for Security Studies (ISS).

His international roles include serving as Legal and Criminal Justice Coordinator at the United Nations Security Council Counter-Terrorism Executive Directorate in New York, and as a Criminal Justice Expert with the UN Office on Drugs and Crime in Vienna. He also served as Executive Director of the ISS, Africa's leading human security policy institute, where he led strategy, partnerships, fundraising and continental policy engagement.

With more than 25 years' experience across government, multilateral institutions and civil society, Anton has worked in over 20 African countries on complex crime, counter-terrorism, organised crime, prosecutorial reform and security-sector transformation. He has advised governments, Attorneys General, UN bodies and international organisations, and has contributed to major policy, legal and institutional reforms across Africa and globally.

Anton is an Advocate of the High Court of South Africa, holds three law degrees, and has completed executive leadership programmes at Harvard and Oxford. He is a World Economic Forum Young Global Leader, a member of the WEF Global Future Council on Governance, and co-author of the Oxford University Press Counter-Terrorism Law Handbook.`
  },
  {
    name:    "Pierre du Plessis",
    role:    "Founder",
    company: "Be Brave",
    photo:   "pierre-du-plessis.webp",
    bio:     `Pierre is the founder of [Be Brave](https://be-brave.co.za/), a Strategy Design Lab that helps businesses and people find clarity in the chaos. With over two decades of experience developing people, building products, and designing strategies, Pierre blends ancient wisdom, systems thinking, and gut feels to create brave roadmaps for the future.

He's spoken on four TEDx stages, written four books, won the Desmond Tutu Gerrit Brand prize for literature, worked with global brands like Tencent, BP, Yum!, Allan Gray, and HATCH, and delivered keynotes all around the world, that feel more like conversations around a campfire than boardroom lectures.

Part strategist, part modern-day philosopher, Pierre's academic research focused on loneliness and belonging and he is fascinated by what it means to be human in an age of machines.

He lives in Cape Town with his wife, and two kids and when he is not reading or lifting weights, enjoys doom-scrolling.`
  },
  {
    name:    "Kevin Lings",
    role:    "Chief Economist",
    company: "STANLIB Asset Management",
    photo:   "kevin-lings.webp",
    bio:     `As STANLIB Asset Management's Chief Economist, Kevin is responsible for domestic and global economic research and forecasts. He also provides input into STANLIB Asset Management's asset allocation processes and provides relevant economic research for our Fixed Income, Property and Equity teams.

Kevin joined then-Liberty Asset Management in 2001 from J.P. Morgan Chase, where he was a member of their macroeconomic research team, providing economic research and analysis to the broader asset management industry in South Africa. Prior professional experience was built as a senior economist within the Nedcor group.

Kevin has an honours degree in economics from Wits University, specialising in international and public-sector finance. He is a widely sought-after media commentator, and has had a number of journal articles published, internationally as well as locally. From the mid-1990s to mid-2000s, Kevin lectured economics, part-time at Wits Business School.

Kevin is the author of a book, The Missing Pieces: Solving South Africa's Economic Puzzle.`
  },
  {
    name:    "Bheki Mahlobo",
    role:    "Economist & Partner",
    company: "Frans Cronje Private Clients",
    photo:   "bheki-mahlobo.webp",
    bio:     `Bheki is an Economist and Partner at Frans Cronje Private Clients (FCPC), a Director at the Social Research Foundation, and Economics & Policy Editor at The Common Sense. Bheki's career began at the Centre for Risk Analysis before he moved into financial markets analysis at ETM Analytics.

He specialises in economic and financial markets research, political trend analysis, and scenario planning, with a particular focus on South Africa's macro outlook, currency markets, and political risk. He has briefed scores of companies on South Africa's long-term economic, markets, and political outlook and has produced an extensive cross-section of client notes and research reports. Bheki co-authored a chapter of the book The Future of Cities with Professor Joel Kotkin of the American Enterprise Institute.

He was raised in the rural Eastern Cape village of Lupapasi and later moved to Johannesburg for his schooling. He holds a Master of Science degree in Economics from Chapman University in California, United States, and is now based full-time in South Africa.`
  },
  {
    name:    "Prof. Adrian Saville",
    role:    "Professor of Economics, Finance & Strategy",
    company: "Gordon Institute of Business Science",
    photo:   "adrian-saville.webp",
    bio:     `Adrian holds a Professorship in Economics, Finance & Strategy at the Gordon Institute of Business Science (GIBS), where he is the Founding Director of the Centre for African Management and Markets (CAMM). He is the author of the Visa Africa Integration Index, the Investec-GIBS Savings Index, and RMB's Where to Invest in Africa Report. In 2025 Adrian co-authored It's About Tyme: Banking Beyond Borders, a book chronicling the rise of one of the world's most innovative digital banking groups. Adrian has worked in many markets, from Brazil to Singapore, and since 2017 he has chaired the investment committee of MeTTa Capital's venture capital fund.

Alongside his academic career, Adrian established and grew an investment firm which was sold to a listed entity in 2017. In 2021 he joined a family investment office to launch their multi-asset investment portfolio alongside a special-opportunities portfolio. In 2023 Adrian returned to his entrepreneurial roots to build Boundless World, an advisory firm focused on capital markets, business model innovation, and growth strategy.

Adrian holds a Bachelor of Arts (Honours) (cum laude), MCom (cum laude) and a PhD (Economics) for which he was awarded the Economics Society of South Africa's Founders Medal. He is a UNESCO laureate, a matriculant of Linacre College (Oxford) and has completed programmes in Capital Markets at New York's Columbia University; competitive strategy at Harvard Business School in Boston; Machine Learning at Stanford; Financial Markets at Yale; and Game Theory at the University of British Columbia.

Adrian is a member of various industry bodies, including the Academy of International Business, the Strategic Management Society, Investment Analysts Society, Economic Society of South Africa, Economic History Society of Southern Africa and Manual of Ideas (Global).`
  },
  {
    name:    "Brandon Zietsman",
    role:    "Executive Chairman",
    company: "PortfolioMetrix",
    photo:   "brandon-zietsman.webp",
    bio:     `Brandon is a key figure in financial services with a strong track record in innovation and strategic leadership. He began his career at Investec, before leading product development at RMB Fund Managers. After a two-year tenure at an equity derivative boutique, he returned to RMB Asset Management as head of quantitative research and later served as CEO of RMB Unit Trusts. In 2008, he joined Barclays, leading Absa Wealth's Investment and Product Office.

In 2010, Brandon founded PortfolioMetrix, a global investment management and technology partner focused on empowering high-performing advisers and specialist multi-managers.

Brandon holds the following qualifications: MSc (Global Challenges) (Dist.), BCom (Accounting & Law), HDip (Tax), IMC, CAIA, CFA.`
  },
  {
    name:    "Etienne Roux",
    role:    "Property Portfolio Manager & Equity Analyst",
    company: "Truffle Asset Management",
    photo:   "etienne-roux.webp",
    bio:     `Etienne joined Truffle in 2013 as an Equity Analyst and currently covers various sectors, including Property, Healthcare, Diversified Industrials, Gold, and various mid-caps. Etienne also has portfolio management responsibilities for Truffle property mandates.

He began his career at Greenwoods Chartered Accountants where he gained invaluable experience in various sectors, including Manufacturing, Property, and Industrials.`
  },
  {
    name:    "Holger Wehner",
    role:    "Managing Director, Global Head of Product Specialists",
    company: "Allianz Global Investors",
    photo:   "holger-wehner.webp",
    bio:     `Holger leads the Global Product Specialists and Editorial function at Allianz Global Investors. Together, the teams combine investment expertise, product knowledge and client insight to position AllianzGI's global investment capabilities for success. Working closely with investment professionals, distribution and clients, they translate investment insights into clear, compelling messages and support products throughout their lifecycle.

Holger joined AllianzGI in 2007 after more than six years at WestLB Mellon Asset Management, where he was a product specialist for equity and convertible strategies. Since then, he has held a series of leadership roles, leading the Equity Product Specialists team before taking responsibility for the firm's Global Product Specialist teams across Equity, Fixed Income and Multi Asset.

Holger holds a master's degree in economics from Justus-Liebig University Giessen, Germany, and is both a CFA charterholder and a Chartered Alternative Investment Analyst (CAIA).`
  },
  {
    name:    "Iain Power",
    role:    "Chief Investment Officer and Director",
    company: "Truffle Asset Management",
    photo:   "iain-power.webp",
    bio:     `Iain leads the investment team and plays a key role in the strategic direction of the business. He has been part of the Truffle team since 2010, when he joined to work with the founders as a senior portfolio manager.

Iain previously worked at RMB Asset Management where he held various positions, including serving as a member of the Board of Directors and the Management Board, and fulfilling the role of a senior investment professional in the equity team.

Iain was keen to join a smaller, owner-managed asset management business where he could be part of building a larger concern, and has been key to Truffle's growth over the last 15 years.`
  },
  {
    name:    "Philip Bradford",
    role:    "Chief Investment Officer SA",
    company: "PortfolioMetrix",
    photo:   "philip-bradford.webp",
    bio:     `Philip is a multiple-award winning Fund Manager with over 25 years' experience. He is the Chief Investment Officer (CIO) at PMX Asset Management and Fund Manager of several fixed income and multi-asset class funds.

He began his career at Investec in 1999 in asset management and as bond and interest rate trader. Prior to joining PMX, he also held CIO roles at two asset management firms. Philip has won numerous fund management accolades including 6 Raging Bull awards.`
  },
  {
    name:    "Magda Wierzycka",
    role:    "Chief Executive Officer",
    company: "Sygnia Group",
    photo:   "magda-wierzycka.webp",
    bio:     `Magda qualified as a Fellow of the Faculty of Actuaries (Edinburgh) in 1994. She has over 20 years' experience in the South African asset management industry and has published widely in the field. She has also served as a board member of the Actuarial Society of South Africa.

Magda started her career as a product development and investments actuary at Southern Life in 1993, where she designed and managed index-tracking funds, followed by two years at Alexander Forbes as an investment consultant. In 1997 she joined Coronation Fund Managers as Head of Institutional Business and a director. While at Coronation she was responsible for growing the institutional assets under management of the company fivefold.

Magda left Coronation in 2003 to start IQvest, a fund of hedge funds company. Later that year, after selling IQvest to the African Harvest group, she was appointed to the position of CEO of African Harvest. Under her stewardship the assets under management of the company grew from R10 billion in 2003 to R35 billion in 2006.

After negotiating the sale of African Harvest Fund Managers to Cadiz Financial Services in 2006, she led the management buy-out of the remainder of the African Harvest group which resulted in the formation of Sygnia.

BBusSc (Actuarial), PhDip (Actuarial), FFA, FASSA, CFP`
  },
  {
    name:    "Lourens Coetzee",
    role:    "Investment Professional",
    company: "Marriott Investment Managers",
    photo:   "lourens-coetzee.webp",
    bio:     `Lourens has been an Investment Professional in the investment team since 2007 and is a member of Marriott's Investment Committee. Having played a major role in refining the investment process over many years, Lourens has a thorough and in-depth understanding of the firm's investment philosophy, which is primarily focused on quality investing.

Marriott's investment style identifies high-quality securities that also generate reliable income, allowing the firm to provide solutions for clients seeking more predictable investment outcomes.`
  },
  {
    name:    "Scott Cooper",
    role:    "Investment Professional",
    company: "Marriott Investment Managers",
    photo:   "scott-cooper.webp",
    bio:     `Scott joined Marriott in 2014 as a Business Analyst, gaining broad experience across the business before transitioning into investment management in 2020. More recently, he has played a key role in developing Marriott's AI-enhanced investment research process, which builds on the firm's established investment philosophy to improve the depth, consistency and efficiency of fundamental company analysis.

Born and raised in Ireland, and having worked in London for three years before joining Marriott, Scott brings an international perspective to investment management, along with a keen interest in offshore equities and technological innovation. He holds a BSc in Mathematics from Durham University and is a CFA Charterholder.`
  },
  {
    name:    "Rob Spanjaard",
    role:    "Chief Executive Officer & Chief Investment Officer",
    company: "Rezco Asset Management",
    photo:   "rob-spanjaard.webp",
    bio:     `Rob is the CEO and Chief Investment Officer of Rezco Asset Management. During his tenure, Rezco has achieved a market-leading investment track record and won eight best fund awards in major categories.

Rob is a graduate of UCT, during which time he won the national Financial Mail reader stock picking competition. He then worked as a portfolio manager for Momentum Life, before leaving to co-lead a private equity deal and subsequently buying into Rezco and returning to investment management.

Rob's lifelong fascination with companies, markets and investing has led to refined investing principles that he has infused into the Rezco team, to create a culture of innovative investment thinking.`
  },
  {
    name:    "Ashveena Teeluckdharry-Khusial",
    role:    "Chief Investment Officer",
    company: "Hollard Investments",
    photo:   "ashveena-teeluckdharry-khusial.webp",
    bio:     `Ashveena is the Chief Investment Officer at Hollard Investments, where she leads the management of the Hollard BCI Unit Trust Funds. She oversees the investment process, including asset allocation, manager research and selection, portfolio construction, monitoring, and reporting. Ashveena chairs the HIM Investment Committee and serves on the Investment Sub-Committee for the Hollard Employees' Pension and Provident Fund.

With 18 years of experience in asset management, Ashveena began her career at PPS Investments before joining Liberty, where she managed the Liberty shareholder investment portfolio. She has been with Hollard Investments for a decade, playing a key role in its growth and success.`
  },
  {
    name:    "André Steyn",
    role:    "Chief Executive Officer & Chief Investment Officer",
    company: "Steyn Capital Management",
    photo:   "andre-steyn.webp",
    bio:     `André started his investment management career in 2002 as a dedicated short selling analyst at Ziff Brothers Investments, a multi-billion dollar hedge fund, where he employed forensic accounting analysis to identify short sale candidates in markets outside of the US. He then joined Temujin Fund Management UK as CEO & Partner, where he was responsible for non-US investments.

André founded Steyn Capital Management in 2009, where he has been CIO and portfolio manager since inception. Steyn Capital has won 14 Hedgenews Africa awards over the 17 full years since inception.`
  },
  {
    name:    "Brian Arcese",
    role:    "Portfolio Manager",
    company: "Foord Asset Management",
    photo:   "brian-arcese.webp",
    bio:     `Brian is a multiple-counsellor portfolio manager on the Foord International and Foord Global Equity Funds. He is also the primary analyst for the global healthcare sector.

He holds a Bachelor of Arts in Economics from Middlebury College, Vermont, and is a CFA charter holder. Brian joined Foord in 2014 and has over 21 years' experience in the financial services industry.`
  },
  {
    name:    "Chris Reddy",
    role:    "Portfolio Manager & Trader",
    company: "All Weather Capital",
    photo:   "chris-reddy.webp",
    bio:     `Chris is a Portfolio Manager and Trader at All Weather Capital, covering both Hedge Funds and Property. He has over 20 years of financial markets experience spanning equities, fixed income, corporate finance and strategy consulting.

He holds the following qualifications: BBusSc (Actuarial Science), CFA.`
  },
  {
    name:    "Conlias Mancuveni",
    role:    "Head: Implemented Portfolio Solutions",
    company: "Hollard Investments",
    photo:   "conlias-mancuveni.webp",
    bio:     `Conlias heads the implemented portfolio solutions capability, which offers advice and bespoke portfolio solutions to institutional clients. He also co-manages the Hollard Prime unit trust range, with oversight and research responsibilities for asset allocation, manager research and portfolio construction.

Conlias has spent time in Australia, where he was a Senior Investment Consultant for National Australia Bank, managing discretionary multi-asset portfolios and providing consulting services to institutional and high-net-worth clients. He first joined Hollard Investments in March 2013 from PPS Investments, where he was an Investment Analyst responsible for manager research and quantitative modelling. He has over 15 years' experience in investment management.

FRM, MSc, MBA.`
  },
  {
    name:    "Jarred Houston",
    role:    "Portfolio Manager & Equity Analyst",
    company: "All Weather Capital",
    photo:   "jarred-houston.webp",
    bio:     `Jarred joined All Weather Capital in March 2020, initially as an Equity Analyst covering Financials, Property, Hold Co's and TMT. He currently fulfils the role of Portfolio Manager (Hedge and Best Ideas) and Equity Analyst.

Jarred started his career in financial services in 2012 as an insurance and technical analyst. He then moved into discretionary fund management in 2014, before joining Johannesburg-based hedge fund Acanthin in 2016 as an equity analyst.

He holds the following qualifications: BCom Hons (Economics), PGDip (Financial Planning Law), CFA, CFP, FRM.`
  },
  {
    name:    "John Gilchrist",
    role:    "Chief Investment Officer",
    company: "PSG Asset Management",
    photo:   "john-gilchrist.webp",
    bio:     `John has been with PSG since December 2018, and is a fund manager in addition to fulfilling his role as CIO.

Prior to joining PSG, he was co-head of the Customised Solutions Boutique at OMIGSA, where he developed and managed a number of multi-asset low risk, equity and hedge fund offerings.`
  },
  {
    name:    "Kyle Hulett",
    role:    "Co-Head: Investments",
    company: "Sygnia Group",
    photo:   "kyle-hulett.webp",
    bio:     `Kyle is Co-Head of Investments at Sygnia Asset Management, a specialist multi-manager with around R460.8 billion in assets under management and administration. Sygnia is known as a disruptor in the South African financial industry, and its team of twenty investment professionals have steered the institutional flagship Sygnia Signature 70 Portfolio to a top-quartile ranking over multiple time periods in the Alexander Forbes Multi-Manager Survey, and the retail flagship Skeleton Balanced 70 to similar success in the Collective Investment Scheme universe.

Prior to joining Sygnia in 2018, Kyle was deputy CIO at Argon Asset Management, where he was an award-winning absolute return manager. Before joining Argon in 2011, he was a portfolio manager at Cadiz Asset Management, Head of Equity Research at Prescient Securities and Head of Alternative Investments at Old Mutual SYmmETRY.

Kyle is a Fellow of the Faculty of Actuaries, a Fellow Member of the Actuarial Society of South Africa and a CFA charter holder.`
  },
  {
    name:    "Linda Eedes",
    role:    "Investment Executive",
    company: "Foord Asset Management",
    photo:   "linda-eedes.webp",
    bio:     `Linda joined Foord in 2022, bringing a wealth of knowledge and experience to the team. She started her investment career as a portfolio manager with Nedcor Investment Bank Asset Management (NIBAM). Her global experience includes seven years in London with bond manager PIMCO, where she represented the European investment team.

She has spent more than 20 years in the industry with roles in research, portfolio management, product development, strategy, and leadership. Linda holds a Bachelor of Commerce (Honours) degree from UCT and is a CFA charter holder.`
  },
  {
    name:    "Marc Beckenstrater",
    role:    "Fund Manager",
    company: "PSG Asset Management",
    photo:   "marc-beckenstrater.webp",
    bio:     `Marc joined PSG in May 2025 as a fund manager.

Prior to joining PSG, Marc held various roles at firms both in South Africa and abroad, including as analyst, portfolio manager, head of research and chief investment officer.`
  },
  {
    name:    "Rashaad Tayob",
    role:    "Portfolio Manager",
    company: "Foord Asset Management",
    photo:   "rashaad-tayob.webp",
    bio:     `Rashaad worked at Prescient Investment Management for seven years, rising to the position of senior portfolio manager. He joined Aeon Investment Management in January 2009 as a portfolio manager and director, where he launched and managed a range of multi-asset products.

Rashaad moved to ABAX in April 2012 in order to expand their capabilities into the fixed income and multi-asset space. He left ABAX to take a short sabbatical, before joining Foord in 2022.

Rashaad holds a Bachelor of Business Science (Honours) (Finance) and is a CFA charter holder.`
  },
  {
    name:    "Reza Fakie",
    role:    "Portfolio Manager",
    company: "Old Mutual Investment Group",
    photo:   "reza-fakie.webp",
    bio:     `Reza is a Portfolio Manager responsible for overseeing both global and local systematic investment strategies. His role also encompasses quantitative research, which is critical to the performance and advancement of the Equity and Multi-Asset investment team's systematic capabilities.

Appointed to his current position in 2022, Reza brings a breadth of industry experience and strong technical expertise, making him a valuable contributor to the team's success. He holds a BBusSc Actuarial Science degree in Quantitative Finance and is a CFA charter holder.`
  },
  {
    name:    "Christo de Wit",
    role:    "Country Manager: South Africa",
    company: "Luno",
    photo:   "christo-de-wit.webp",
    bio:     `Christo is Luno's Country Manager for South Africa, a role he has held for over three years. His experience spans multiple industries, including media, fintech, and e-commerce, across both South Africa and Southeast Asia, with companies like Media24, Rocket Internet and TrueMoney.

Christo is a strong advocate for blockchain technology and its potential to transform the global financial system for the better and drive financial inclusion.`
  },
  {
    name:    "Andy Nielsen",
    role:    "Managing Director, Head of International Product Strategy",
    company: "BlackRock",
    photo:   "andy-nielsen.webp",
    bio:     `Andy is Head of International Product Strategy for BlackRock's Global Allocation and GA Selects franchises. He serves as a senior commercial and investment representative of the Global Allocation team, working with retail, wealth and institutional clients globally.

In addition to leading product strategy across EMEA, APAC and LATAM, Andy is also leading Global Allocation 3.0, the next phase of the franchise's global evolution. The initiative is focused on modernising client access, accelerating adoption across platforms and models, expanding global distribution, and positioning the strategy for emerging investment wrappers and delivery channels.

Since joining BlackRock in 2010, Andy has held roles spanning operations, product strategy and global distribution, and he joined the Global Allocation team in 2013. He holds a BA in Communication and Media Studies from Goucher College (cum laude) and a Master's in Management from Durham University.`
  },
  {
    name:    "Peter Kempen",
    role:    "Head of Distribution",
    company: "Coronation Fund Managers",
    photo:   "peter-kempen.webp",
    bio:     `Peter joined Coronation in 2011 as Head of Retail Distribution, and is a member of the management committee for the Personal Investment unit. His key responsibility is to ensure exceptional client service through the dissemination of relevant information to the investment advice community.

He holds the following qualifications: BCom (Hons) Investment Management, CFP.`
  },
  {
    name:    "Pieter Koekemoer",
    role:    "Head of Personal Investments",
    company: "Coronation Fund Managers",
    photo:   "pieter-koekemoer.webp",
    bio:     `Pieter is Head of Personal Investments at Coronation. His key responsibility is to ensure exceptional client service through a combination of appropriate product, relevant market information and good client outcomes.

He holds the following qualifications: CA (SA), CFA.`
  },
  {
    name:    "Abdul Davids",
    role:    "Head of SA Research",
    company: "Camissa Asset Management",
    photo:   "abdul-davids.webp",
    bio:     `Abdul joined Camissa Asset Management in 2008 and serves as portfolio manager. He leads the firm's research function and manages its Shariah-compliant retail unit trusts and institutional client portfolios.

Prior to joining Camissa, he spent 10 years at Allan Gray as a senior investment analyst and portfolio manager, where he developed research capabilities, managed client portfolios and mentored analysts. He graduated from the University of Cape Town in 1996.`
  },
  {
    name:    "Bastian Teichgreeber",
    role:    "Chief Investment Officer",
    company: "Prescient Investment Management",
    photo:   "bastian-teichgreeber.webp",
    bio:     `Bastian became Chief Investment Officer at Prescient Investment Management in 2021, capping an eight-year journey with the organisation. He began in August 2015 as a Portfolio Manager, navigating diverse multi-asset strategies, before advancing to Head of Asset Allocation in 2018 and Head of Investment Research in 2019.

Throughout his tenure, Bastian has been instrumental in developing actively managed investment strategies spanning diverse asset classes. His expertise is particularly noteworthy in the meticulous management of optimal fixed-income allocations within multi-asset class funds.

Qualifications: BA (Honours) in Banking and Financial Management, Ravensburg University of Cooperative Education, Germany; MSc in Banking and Financial Management, University of Liechtenstein.`
  },
  {
    name:    "Gavin Wood",
    role:    "Chief Investment Officer",
    company: "Camissa Asset Management",
    photo:   "gavin-wood.webp",
    bio:     `Gavin founded Camissa Asset Management in 2002 and serves as chief investment officer and executive director. He has led the investment team since inception, directing the firm's investment research and portfolio construction processes, and manages portfolios across equity and multi-asset strategies.

Previously, he was an investment analyst at Coronation Fund Managers.`
  },
  {
    name:    "Imelda Watkins",
    role:    "Head of Research",
    company: "Hollard Investments",
    photo:   "imelda-watkins.webp",
    bio:     `Imelda is the Head of Research at Hollard Investment Management, where she leads the centralised research function covering manager research, responsible investment, and broader investment research.

She brings over 20 years of experience in manager research and investment management, including portfolio management specialising in alternative investments.`
  },
  {
    name:    "Jean-Pierre Matthews",
    role:    "Head of Product",
    company: "Matrix Investments",
    photo:   "jean-pierre-matthews.webp",
    bio:     `Jean-Pierre joined Matrix in 2019 as Head of Product, responsible for the development and distribution of the Matrix product range. He is also a Key Individual, Representative and member of the Investment Committee at Matrix.

JP started his career in financial markets in 1996 as a fixed income analyst and trader. He has been a long-standing proponent of the hedge fund industry in South Africa and was involved in the establishment of various alternative asset management and securities trading businesses over the years. Before joining Matrix, he was a portfolio manager and head of business at a large institutional alternative asset manager.

He has a degree in actuarial science and is a CFP and CFA charter holder.`
  },
  {
    name:    "Martiens Barnard",
    role:    "Head of Technical Marketing",
    company: "Momentum Wealth",
    photo:   "martiens-barnard.webp",
    bio:     `Martiens is the Head of Technical Marketing at Momentum Wealth and has been with the company since 2013.

Before joining Momentum Wealth, Martiens worked in the banking and life insurance industries where, in both cases, he had a strong investment focus. He is an actuary by profession and is the author of Secure in Risk, a whitepaper exploring retirement income.`
  },
  {
    name:    "Matthew Pouncett",
    role:    "Portfolio Manager & Financial Analyst",
    company: "Laurium Capital",
    photo:   "matthew-pouncett.webp",
    bio:     `Matthew joined Laurium Capital in 2013 and was promoted to Portfolio Manager of the Laurium Hedge Funds in 2019.

Prior to joining Laurium, he worked in Deloitte's Corporate Finance Transaction Services team performing buy-side due diligence reviews. After completing his articles at Deloitte's Johannesburg office, he was seconded to Deloitte San Francisco.

Matthew has a Bachelor of Commerce (Honours) in Accounting from the University of Johannesburg, and is a CA (SA) and CFA charter holder.`
  },
  {
    name:    "Melanie Stockigt",
    role:    "Investment Analyst & Portfolio Manager",
    company: "Granate Asset Management",
    photo:   "melanie-stockigt.webp",
    bio:     `Melanie started her career in 1997 at Standard Corporate & Merchant Bank. From 2002 to 2005 she was at Coronation Fund Managers, where she was head of the fixed interest team, managing fixed interest institutional and retail portfolios as well as the Coronation Strategic Income Fund.

Melanie was a founding member of Tantalum Capital, where for 15 years she was Head of Fixed Interest and the portfolio manager for the fixed income and multi-asset portfolios. She joined Granate from Laurium Capital, where she was a portfolio manager focusing on fixed income and multi-asset portfolios.

Qualifications: BCom (Hons) (Financial Management), MCom (Financial Management), CIMA.`
  },
  {
    name:    "Rupert Hare",
    role:    "Head of Multi-Asset",
    company: "Prescient Investment Management",
    photo:   "rupert-hare.webp",
    bio:     `Rupert is Head of Multi-Asset Strategies at Prescient. With an extensive background in the hedge fund space gained in London, he joined Prescient in 2018 as a quantitative analyst.

He is Portfolio Manager of the Prescient Balanced, Prescient Defensive and Prescient Global Balanced Funds, and steers the direction of all Multi-Asset strategies. His leadership extends beyond day-to-day operations to oversight of ongoing quantitative research projects designed to strengthen Prescient's investment offering.

Qualifications: MSc in Investment Management, University of London; BCom (Hons) in Financial Analysis and Portfolio Management, UCT. CFA and CAIA charter holder.`
  },
  {
    name:    "Dawie de Villiers",
    role:    "Group Chief Executive",
    company: "Alexforbes",
    photo:   "dawie-de-villiers.webp",
    bio:     `Dawie has been Group Chief Executive of Alexforbes since 2018 and has more than three decades of experience across financial services, retirement, employee benefits and investment management.

Prior to joining Alexforbes, he spent 25 years at Sanlam, holding several senior executive positions including Chief Executive Officer of Sanlam Employee Benefits.

An actuary by training, Dawie is a Fellow of the Actuarial Society of South Africa, holds a BSc in Actuarial Science and completed the Advanced Management Programme at INSEAD.`
  },
  {
    name:    "Cristina Dyer",
    role:    "Portfolio Manager",
    company: "Evenlode",
    photo:   "cristina-dyer.webp",
    bio:     `Cristina is a co-Portfolio Manager on the Evenlode Global Equity strategies team and joined Evenlode in 2020. She has over 10 years' experience in analytical roles and began her career in medical sciences before moving to finance.

Cristina holds a doctorate in Immunology from the University of Oxford and a first-class degree in Pharmacy from the University of Bath, and is a CFA charter holder.`
  },
  {
    name:    "Gaylin Matthews",
    role:    "Head of Private Clients",
    company: "BetterBond",
    photo:   "gaylin-matthews.webp",
    bio:     `Gaylin is a banking and finance professional with more than 25 years of experience across credit, lending and financial services. Having built a career across RMB, Absa Wealth and Investec, she has developed deep expertise in structuring complex lending solutions and advising clients on strategic financing opportunities.

At Investec, Gaylin held leadership roles, leading high-performing teams while maintaining a strong focus on client service, sound credit decision-making and tailored financial solutions. She has worked with business owners, entrepreneurs, C-suite individuals and private clients, helping them navigate sophisticated funding requirements and achieve their long-term financial objectives. Known for a practical, solutions-focused approach, she has earned a reputation for simplifying complex financial structures and building trusted, long-standing client relationships.

Gaylin holds a Bachelor of Commerce in Economics and an Honours degree in Investment Management.`
  },
  {
    name:    "Graeme Saggers",
    role:    "Director & Head of Tax",
    company: "Nolands",
    photo:   "graeme-saggers.webp",
    bio:     `Graeme is a Chartered Accountant and Chartered Tax Advisor, and holds a Master of Commerce degree in Taxation. He is the Head of Tax at Nolands, where he advises high-net-worth individuals, family offices and businesses on local and international tax structuring, with a particular focus on fiduciary and cross-border matters.

Alongside his advisory work, Graeme lectures on the Tax Masters and Tax Honours programmes at the University of Cape Town and represents the University at academic tax conferences locally and abroad. He enjoys bridging academic insight with real-world application, and his practical approach and engaging style have made him a valued voice in South Africa's professional and academic tax community.`
  },
  {
    name:    "Hugh Yarrow",
    role:    "Co-founder & Portfolio Manager",
    company: "Evenlode",
    photo:   "hugh-yarrow.webp",
    bio:     `Hugh is the co-founder of Evenlode and the lead Portfolio Manager of Evenlode Income, having launched the fund in October 2009. He previously managed several equity income funds at Rathbone Unit Trust Management.

Hugh graduated from the University of Edinburgh with a first-class degree in Philosophy and Mathematics, and is a fellow of the Chartered Institute for Securities and Investment.`
  },
  {
    name:    "Lauren Marsh",
    role:    "Managing Director",
    company: "Currency Partners",
    photo:   "lauren-marsh.webp",
    bio:     `Driven by a passion for people and a sharp eye for numbers, Lauren has worked in financial services for nearly two decades. She started out at Sable International in 2007, driving business development in FX, before spending eight years at Bidvest Bank, where she rose through the ranks to lead the Corporate and Retail Banking division for the Western Cape.

She joined Currency Partners in 2018 as Sales Director, where she helped accelerate growth and sharpen the company's market edge, and has since stepped into the role of Managing Director, leading the business into its next chapter.`
  },
  {
    name:    "Lisa Czepek",
    role:    "Managing Director",
    company: "Henley & Partners South Africa",
    photo:   "lisa-czepek.webp",
    bio:     `Lisa is the Managing Director at Henley & Partners South Africa. Based in Cape Town, she is responsible for operations in South Africa and for expanding into Southern Africa. Her work includes advising direct clients on residence and citizenship programmes and ensuring applications are processed diligently within the applicable regulations.

Lisa has extensive knowledge of residence and citizenship acquisition processes in these markets, and her solid legal background underpins the service she provides. As a South African national who also holds Australian and Austrian citizenship, she understands both the restraints of a limiting passport and the benefits of being a global citizen. She is a member of the Investment Migration Council.`
  },
  {
    name:    "Charlotte Sargent",
    role:    "Client Portfolio Manager",
    company: "Natixis Investment Managers",
    photo:   "charlotte-sargent.webp",
    bio:     `Charlotte is engaged to support WCM Investment Management, communicating the firm's investment thinking while servicing its investors.

Since beginning her investment career in 2016, Charlotte's experience includes a position as a Client Portfolio Manager at H2O Asset Management. She earned her BSc in Mathematics and Physics from Durham University.`
  },
  {
    name:    "Eugene Visagie",
    role:    "Director & Head of Strategy",
    company: "Optimum Investment Group",
    photo:   "eugene-visagie.webp",
    bio:     `As Director and Head of Strategy at Optimum Investment Group, Eugene leads a team of professionals providing multi-asset investment solutions to a diverse range of clients. He has over 18 years of experience in financial services, with a strong background in portfolio management, manager research and asset allocation.

Eugene started his career as a Lecturer in Statistics at the University of Stellenbosch, where he obtained his Master of Commerce degree in Financial Risk Management. He has extensive experience in financial markets and played an integral role in formulating regulations for hedge funds as chairperson of the ASISA Hedge Fund Standing Committee.

He is a qualified Chartered Financial Analyst and a Certified Financial Risk Manager, and is passionate about delivering innovative, tailored investment solutions that meet the needs and objectives of the group's clients.`
  },
  {
    name:    "Jonel Matthee Ferreira",
    role:    "Chief Executive Officer",
    company: "Cogence",
    photo:   "jonel-matthee-ferreira.webp",
    bio:     `Jonel has over 20 years of senior management experience in asset management, including more than a decade leading multi-managers. She joined Cogence from Sanlam Multi-Management in 2024 as CEO and CIO, after holding a similar role at Absa Multi-Management.

She has an AMP from IMD Business School in Switzerland, an MBA from Vlerick Leuven Ghent Management School in Belgium, and a BCom (Hons) in Business Management and a BCom in Mathematics from the University of Stellenbosch.`
  },
  {
    name:    "Karl Leinberger",
    role:    "Chief Investment Officer",
    company: "Coronation Fund Managers",
    photo:   "karl-leinberger.webp",
    bio:     `Karl is Chief Investment Officer and manages the Coronation Balanced Plus, Equity and SA Equity funds. He is also a co-manager of the Coronation Global Opportunities Equity Fund.

He joined Coronation in 2000 and has 26 years' investment experience.`
  },
  {
    name:    "Leigh Kohler",
    role:    "Head of Strategic Investments & Manager Research",
    company: "INN8 Invest",
    photo:   "leigh-kohler.webp",
    bio:     `Leigh joined INN8 Invest in 2020 as Head of DFM. His remit covers DFM and fund solutions for the independent financial adviser market and the Standard Bank Group, including Liberty.

He started in the industry in 2003 at Glacier, where he held a number of roles including Head of Investment Administration, Head of Research and Head of Investment Solutions — a portfolio spanning Glacier Research, Glacier Manco and Glacier Invest. He joined Sanlam Multi-Manager in 2019 as Head of Business Solutions, continuing his work within the DFM under a broader mandate covering product, distribution, proposition and institutional business.

He holds a BCom (Hons) and an MBA.`
  },
  {
    name:    "Nicolas Nussbaum",
    role:    "Managing Director, Head of Hedge Funds Investor Relations, EMEA",
    company: "BlackRock",
    photo:   "nicolas-nussbaum.webp",
    bio:     `Nicolas is Head of BlackRock Hedge Funds Investor Relations in EMEA, within the Portfolio Management Group. In this newly created role, he and his team oversee and coordinate fundraising and product strategy for BlackRock's hedge fund and liquid alternative businesses across the full spectrum of clients — from pension funds, institutions and sovereign wealth funds to private banks, funds of hedge funds, and family offices and IFAs across Europe, the Middle East and Africa. He is also Head of the BlackRock Geneva office.

Prior to taking up the role in 2024, Nicolas was a Managing Director in BlackRock Alternatives Specialists, responsible for the firm's hedge fund and liquid alternatives activities in EMEA, overseeing hedge fund sales and leading alternative fundraising across both hedge funds and private markets in Switzerland. Before extending his responsibilities across EMEA in January 2018, he was Head of Hedge Funds & Liquid Alternatives for Switzerland. Prior to joining the alternatives business in January 2015, he was Head of Retail Sales for Geneva and French-speaking Switzerland, covering private banks, international banking groups, IFAs and family offices.

He holds a Master's degree in Finance and Economics from the HEC School of Business, University of Lausanne.`
  },
  {
    name:    "Roné Swanepoel",
    role:    "Head of Distribution, South Africa",
    company: "Morningstar Investment Management",
    photo:   "rone-swanepoel.webp",
    bio:     `Roné is Head of Distribution at Morningstar Investment Management South Africa, where she leads the firm's national client and distribution strategy, overseeing the consulting and flagship portfolio teams as well as business development and adviser engagement across the region.

With more than a decade of experience in financial services, Roné has played a key role in shaping Morningstar's discretionary fund management and consulting proposition in South Africa. She works closely with financial adviser firms and institutional partners to deliver scalable investment solutions underpinned by Morningstar's global research and local expertise. Prior to joining Morningstar, she held roles in business development and investment consulting, gaining deep experience in discretionary fund management, adviser enablement and portfolio solutions.

She holds the CFA designation and a BCom (Hons) with a double major in Financial Analysis and Financial Planning from the University of Stellenbosch.`
  },
  {
    name:    "Victoria Reuvers",
    role:    "Managing Director & Portfolio Manager",
    company: "Point Capital",
    photo:   "victoria-reuvers.webp",
    bio:     `Victoria is a Managing Director and Portfolio Manager at Point Capital, where she leads investment strategy and oversees domestic and global portfolios. Her expertise spans asset allocation, manager selection and portfolio construction, and she is passionate about turning investment principles into practical outcomes for clients.

At Point Capital she helps financial advisers build robust solutions by partnering with exceptional investment managers, diversifying thoughtfully, keeping costs sensible and thinking long term. She also works closely with advice firms on business growth, acquisitions and succession planning. Before joining Point Capital and WealthStrat, Victoria was Managing Director of Morningstar Investment Management South Africa, where she led the business and helped establish its local investment capability. She began her career at Standard Corporate and Merchant Bank in 2002 and has held senior roles across the investment landscape ever since.

Victoria has a particular interest in the behavioural side of investing. She believes markets are driven by people as much as numbers, and that the best outcomes come from combining good process, sound judgement and a long-term perspective. She holds a Bachelor's degree in Finance from the University of Cape Town and has 23 years of experience in financial services.`
  },
  {
    name:    "Jimmy Moyaha",
    role:    "Financial Markets Specialist",
    company: "",
    photo:   "jimmy-moyaha.webp",
    bio:     `Jimmy is an entrepreneur and seasoned financial markets specialist with a decade of active involvement in financial markets. Specialising in consulting and advisory, he focuses on alternative assets, private equity and derivatives, where he leverages extensive industry insight to drive value and growth.

With a career spanning roles in strategy and market expansion for numerous international firms, Jimmy has established himself as a key player in African financial services. Beyond his work in financial markets, he is an experienced speaker and moderator, having hosted major international events including the Finance in Common Summit and the Finance Magnates Africa Summit.

He currently hosts The SAFM Market Update, South Africa's third-largest business radio show, where he provides in-depth financial insight and analysis.`
  },
  {
    name:    "John Lamb",
    role:    "Equity Investment Director",
    company: "Capital Group",
    partner: "Lumen Asset Management",
    photo:   "john-lamb.webp",
    bio:     `John is an equity investment director at Capital Group. He has 10 years of industry experience and has been with Capital Group for 7 years. Prior to joining Capital, John worked as a strategic product management associate at BlackRock.

He holds a bachelor's degree in economics and management from the University of Oxford and the Chartered Financial Analyst designation. John is based in London.`
  },
  {
    name:    "Richard Carlyle",
    role:    "Equity Investment Director",
    company: "Capital Group",
    partner: "Lumen Asset Management",
    photo:   "richard-carlyle.webp",
    bio:     `Richard is an equity investment director at Capital Group. He has 44 years of investment industry experience and has been with Capital Group for 20 years.

Prior to joining Capital, Richard was head of equities for Henderson Investors. Before that he was a fund manager for Morgan Grenfell Asset Management, a pension fund manager for British Petroleum, and an analyst for Equity & Law Life Assurance Society.

He holds a bachelor's degree in economics with honours from Leicester University. Richard is based in London.`
  },
  {
    name:    "Tarris Arnold",
    role:    "Senior Sales Lead: Africa",
    company: "Luno",
    photo:   "tarris-arnold.webp",
    bio:     `Tarris helps fintechs, banks, asset managers and traders across Africa access digital assets and stablecoin infrastructure.

As Senior Sales Lead for Africa at Luno, he leads the group's commercial and partnerships work across the continent, and additionally supports Luno's subsidiaries GTXN (cross-border payments) and BlockTower (stablecoin issuance).

Previously at Founders Factory Africa and UBU Global, he advised and developed over 40 African startups.`
  },
  {
    name:    "Chetan Ramlall",
    role:    "Portfolio Manager: Systematic Solutions",
    company: "STANLIB Asset Management",
    photo:   "chetan-ramlall.webp",
    bio:     `Chetan joined STANLIB Asset Management in March 2019, after three years as an electrical engineer in the FMCG industry, where he led multi-disciplinary engineering teams across several key projects before moving into asset management.

He was responsible for driving quantitative research across multi-factor, multi-asset and indexation strategies in the Systematic Solutions team, before being promoted to Portfolio Manager across the systematic active equity fund range. Chetan is also involved in driving AI and machine learning initiatives at the firm.

He holds an MPhil in Mathematical Finance from the University of Cape Town (with distinction) and a BSc (Hons) in Electrical Engineering from the University of KwaZulu-Natal, and has received numerous awards for academic achievement. His long-term goal is to be a multi-skilled researcher and portfolio manager who can combine academia, technology and data to solve challenging investment problems.

Outside work his interests are outdoors — hiking, staying active and learning about science.`
  },
  {
    name:    "Carl Chetty",
    role:    "Head of Investment Proposition",
    company: "Equilibrium Investment Management",
    photo:   "carl-chetty.webp",
    bio:     `Carl re-joined Equilibrium Investment Management in June 2025 as Head of Investment Proposition, after serving as a portfolio manager in the team from 2017 to 2021. He is responsible for continually evolving the firm's discretionary fund management proposition to meet the needs of advisers and investors, and is also a portfolio manager on various client investment portfolios.

Carl has 13 years' investment experience, having previously held analyst, portfolio management and business development roles at Citadel Wealth Management, Hollard Investments, Momentum Investment Consulting and STANLIB Multi-Manager.

He has a BBusSci (Hons) degree from UCT and is a CFA charter holder.`
  },
  {
    name:    "Florbela Yates",
    role:    "Head",
    company: "Equilibrium Investment Management",
    photo:   "florbela-yates.webp",
    bio:     `Florbela began her career in November 1993 as a consultant with Alexander Forbes in the health care division. She spent six years there before transferring to Investment Solutions as a senior marketing executive. After 13 years with the group, she joined RMB International as the company's head of institutional business in South Africa.

She then joined STANLIB Multi-Manager, where she was involved in growing institutional assets, product development and institutional reporting, before joining Hollard Investments as an investment specialist consultant to the company's investment team for three years.

Since January 2017, Florbela has been head of Equilibrium — previously Momentum Investment Consulting — an independent discretionary fund manager in the Momentum Metropolitan group. She has a BCom (Economics, Business Finance and Marketing) degree and is a CFP professional.`
  },
  {
    name:    "Menzi Lukhele",
    role:    "Deputy CEO & Executive Head of Business Development",
    company: "Taquanta",
    partner: "Lumen Asset Management",
    photo:   "menzi-lukhele.webp",
    bio:     `Menzi has nearly 20 years of experience in financial services across banking and investment management. He most recently departed as a Managing Director from Citigroup's Corporate & Investment Banking business in New York, where he owned institutional relationship management — advising a portfolio of Fortune 500 corporate clients on strategic corporate finance objectives, and delivering Citi's value proposition across capital markets, lending, risk management, securities services, trade and transaction banking.

Menzi previously worked with Taquanta between 2016 and 2019 as Head of Development, responsible for relationships with institutional investors and asset allocators, where he drove the firm's assets under management growth and client retention strategies.

Alongside the business development function, he now sits on the Executive Committee, helping manage the business and drive organisational strategy. He holds an MBA from the University of Cape Town's Graduate School of Business and a BA from Connecticut College, where he studied Economics, International Relations and Applied Statistics.`
  },
  {
    name:    "Michael Temple",
    role:    "Portfolio Manager",
    company: "Prescient Investment Management",
    photo:   "michael-temple.webp",
    bio:     `Michael joined Prescient in August 2020 through the Prescient Graduate Programme. By February 2021 he had moved into a permanent position within the Investment Team as a Quantitative Analyst, where he played a key role in supporting the Chief Investment Officer with the formulation, development and implementation of investment strategies.

In November 2024 Michael moved into a more specialised role within the Cash and Income team, continuing as a Quantitative Analyst, and in October 2026 he was appointed Portfolio Manager.

Michael has been in the industry for six years. He holds a BSc (Hons) in Economics and Finance from the University of London and is a CFA charter holder.`
  },
  {
    name:    "Nadir Thokan",
    role:    "Head of DFM",
    company: "Investment Solutions by Alexforbes",
    photo:   "nadir-thokan.webp",
    bio:     `Nadir assumed the role of Head of Investment Consulting Strategy at Alexforbes in October 2022, overseeing the research and best practice division. His expertise covers formulating default investment strategies and adapting to legislative changes affecting them, and his insights help advisers optimise the use of different investment products for both mandatory and optional investments. His work developing investment frameworks and solutions established him as an integral member of the Investment Solutions Discretionary Fund Management team.

In November 2026 he became Head of DFM at Investment Solutions by Alexforbes, taking overall responsibility for the DFM's investment and IFA servicing proposition to the market.

Before joining Alexforbes, Nadir spent two years at SEI Investments, a global multi-manager, advising South African clients on allocations across regional and global multi-managed portfolios. He began in the industry at 27four Investment Managers, where he spent nine years — starting as an investment analyst, progressing to investment strategist and eventually Chief Investment Officer, managing domestic and global portfolios worth approximately R30 billion. Under his leadership several unit trust portfolios were recognised for risk-adjusted performance, including Raging Bull and Morningstar awards.

Nadir holds a Bachelor of Commerce (Hons) degree from the University of the Witwatersrand.`
  },
  {
    name:    "Liang Du",
    role:    "Chief Investment Officer",
    company: "Prescient China",
    photo:   "liang-du.webp",
    bio:     `Liang graduated with BBusSci (Hons) and MBA degrees from the University of Cape Town, and holds the CFA and CQF designations. He grew up in Johannesburg before moving to Cape Town to study at UCT.

He joined Prescient Investment Management in 2005 after graduating and helped create Prescient's first equity products. Over more than a decade at Prescient South Africa, Liang was promoted to fund manager of the Prescient Positive Return and Balanced portfolios, eventually becoming Head of Asset Allocation, responsible for asset allocation decisions across all Prescient portfolios.

Liang created Prescient's China business in 2012, after Prescient became the first company in Africa to be awarded China's QFII licence. He moved to Shanghai in 2016 with the rest of the Prescient China team, where he now heads up the country unit and oversees the entire China investment function.`
  }
];

/* =========================================================
   MACHINERY
   ========================================================= */
(function () {
  "use strict";

  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- register links ---------- */
  const hasRegister = REGISTER_URL && REGISTER_URL !== "#";

  $$("[data-register]").forEach(a => {
    if (!hasRegister) {
      // holding state: no link, no arrow, not focusable
      a.classList.add("cta-soon");
      a.removeAttribute("href");
      a.setAttribute("role", "text");
      a.setAttribute("aria-disabled", "true");
      const label = $("span", a);
      if (label) label.textContent = REGISTRATION_SOON;
      const arrow = $(".arrow", a);
      if (arrow) arrow.remove();
      return;
    }
    a.setAttribute("href", REGISTER_URL);
    if (/^https?:/i.test(REGISTER_URL)) {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    }

    /* Analytics: registration is the point of the site, so record which
       button placement earned the click. Safe no-op if gtag is blocked. */
    a.addEventListener("click", () => {
      if (typeof window.gtag !== "function") return;
      const where = a.closest("#mobileMenu") ? "mobile_menu"
                  : a.closest(".nav")        ? "nav"
                  : a.closest(".hero")       ? "hero"
                  : a.closest("#contact")    ? "contact"
                  : "other";
      window.gtag("event", "register_click", {
        placement: where,
        link_url: REGISTER_URL
      });
    });
  });

  /* ---------- drifting image slideshows (hero + contact) ---------- */

  // serve the lighter 1200px crops to small screens
  const small = window.innerWidth <= 900 || (window.devicePixelRatio || 1) < 1.5 && window.innerWidth <= 1100;
  const srcFor = s => small ? s.dataset.src.replace(".webp", "@1200.webp") : s.dataset.src;

  const shows = [];

  function makeSlideshow(slides, opts) {
    opts = opts || {};
    if (!slides.length) return null;

    const dotsWrap = opts.dots || null;
    const dwell = opts.dwell || 7000;
    let idx = 0, timer = null;

    slides.forEach((s, i) => {
      const url = srcFor(s);
      const img = new Image();
      img.onload  = () => { s.style.backgroundImage = `url("${url}")`; };
      img.onerror = () => { s.style.backgroundImage = `url("${s.dataset.src}")`; };
      img.src = url;

      if (dotsWrap) {
        const b = document.createElement("button");
        b.setAttribute("role", "tab");
        b.setAttribute("aria-label", "Background image " + (i + 1));
        b.addEventListener("click", () => { show(i); restart(); });
        dotsWrap.appendChild(b);
      }
    });

    const dots = dotsWrap ? $$("button", dotsWrap) : [];

    function show(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => {
        if (i === idx) {
          s.classList.remove("on");
          void s.offsetWidth;          // restart the drift animation
          s.classList.add("on");
        } else {
          s.classList.remove("on");
        }
      });
      dots.forEach((d, i) => d.classList.toggle("on", i === idx));
    }
    function restart() {
      clearInterval(timer);
      if (!reduce) timer = setInterval(() => show(idx + 1), dwell);
    }
    function stop() { clearInterval(timer); }

    show(0); restart();
    const api = { show, restart, stop };
    shows.push(api);
    return api;
  }

  // landing
  makeSlideshow($$(".hero-slide"), { dots: $("#heroDots"), dwell: 7000 });

  // any section carrying its own background (currently Contact).
  // Slower dwell, and it only runs while the section is on screen.
  $$("[data-slideshow]").forEach(bg => {
    const show = makeSlideshow($$(".sec-slide", bg), { dwell: 9000 });
    if (!show) return;
    const section = bg.closest("section");
    if (!section || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(entries => {
      entries.forEach(en => en.isIntersecting ? show.restart() : show.stop());
    }, { threshold: 0 }).observe(section);
  });

  document.addEventListener("visibilitychange", () => {
    shows.forEach(s => document.hidden ? s.stop() : s.restart());
  });

  /* ---------- sponsor ticker: clone for a seamless loop ---------- */
  const track = $("#tickerTrack"), list = $("#tickerList");
  if (track && list) {
    const clone = list.cloneNode(true);
    clone.removeAttribute("id");
    clone.setAttribute("aria-hidden", "true");
    $$("img", clone).forEach(i => i.setAttribute("alt", ""));
    track.appendChild(clone);
  }

  /* ---------- nav: solid on scroll + scrollspy ---------- */
  const nav = $("#nav"), progress = $("#progress");
  const links = $$("#navLinks a");
  const sections = links.map(a => $(a.getAttribute("href"))).filter(Boolean);

  /* The hero shows the dates at full size, so the fixed bar stays hidden until
     the hero is nearly gone, then slides in. A small hysteresis gap stops it
     flickering when someone parks the page right on the threshold. */
  const heroSec = $("#landing");
  let barIn = false;
  function updateBar(y) {
    const edge = heroSec ? heroSec.offsetHeight - 140 : 420;
    const want = y > (barIn ? edge - 60 : edge);
    if (want !== barIn) {
      barIn = want;
      document.body.classList.toggle("bar-in", want);
    }
  }

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("solid", y > 60);
    updateBar(y);

    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";

    const line = y + window.innerHeight * 0.32;
    let active = sections[0];
    sections.forEach(s => { if (s.offsetTop <= line) active = s; });
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + active.id));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  const burger = $("#burger"), menu = $("#mobileMenu");
  function closeMenu() {
    burger.classList.remove("open");
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  burger.addEventListener("click", () => {
    const open = !menu.classList.contains("open");
    burger.classList.toggle("open", open);
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });
  $$("a", menu).forEach(a => a.addEventListener("click", closeMenu));

  /* ---------- speakers ---------- */
  const PLACEHOLDER = `<svg class="ph" viewBox="0 0 100 110" fill="currentColor" aria-hidden="true">
      <circle cx="50" cy="34" r="21"/>
      <path d="M50 62c-21 0-38 15-38 34v14h76V96c0-19-17-34-38-34Z"/>
    </svg>`;

  const grid = $("#speakerGrid");

  /* Alphabetical by first name, as the names read on the cards. Honorifics
     are stripped first so "Prof. Anton du Plessis" sorts on Anton, not Prof.
     Falls back to the surname if two people share a first name. TBA slots
     always sort to the end. */
  const TITLES = /^(prof|professor|dr|doctor|adv|advocate|mr|mrs|ms|miss|sir)\.?$/i;

  const INITIAL = /^[A-Za-z]\.?$/;          // a middle initial is not a surname

  const nameParts = sp => {
    if (!sp.name) return { first: "￿", last: "￿" };
    let parts = sp.name.trim().split(/\s+/).filter(p => !TITLES.test(p));
    const first = parts[0] || "";
    // drop middle initials so "Adrian D. Saville" files under S, not D
    const rest = parts.slice(1).filter(p => !INITIAL.test(p));
    return {
      first: first.toLocaleLowerCase("en-ZA"),
      last:  (rest.join(" ") || first).toLocaleLowerCase("en-ZA")
    };
  };
  const ordered = SPEAKERS.slice().sort((a, b) => {
    const A = nameParts(a), B = nameParts(b);
    return A.first.localeCompare(B.first, "en-ZA")
        || A.last.localeCompare(B.last, "en-ZA");
  });

  /* Choose a column count that divides the line-up evenly where possible, so
     no single card is left orphaned on its own row. Six goes 3 x 2 rather
     than 5 + 1; eight goes 4 x 2; ten goes 5 x 2.
     Past a dozen the even-division rule starts working against us — 27 divides
     by 3 and 56 by 4, but those column counts across a 1280px page make the
     cards enormous and the grid endless. So above twelve we simply hold at
     five and centre the last card if it ends up alone. */
  const columnsFor = n => {
    if (n <= 5) return Math.max(n, 1);
    if (n > 12) return 5;
    for (const c of [5, 4, 3]) if (n % c === 0) return c;
    return 4;
  };
  const cols = columnsFor(ordered.length);
  grid.style.setProperty("--cols", cols);

  /* Accent-insensitive compare, so a search for "rone" matches Roné and
     "andre" matches André. */
  const fold = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  ordered.forEach((sp, i) => {
    // { tba: true } renders a muted, non-clickable "to be announced" card
    if (sp.tba) {
      const slot = document.createElement("div");
      slot.className = "speaker speaker-tba rv rv-d" + Math.min(i + 1, 4);
      slot.innerHTML = `
        <span class="speaker-photo">${PLACEHOLDER}</span>
        <span class="speaker-meta"><span class="nm">To Be Announced</span></span>`;
      grid.appendChild(slot);
      return;
    }

    const btn = document.createElement("button");
    btn.className = "speaker rv rv-d" + Math.min(i + 1, 4);
    btn.type = "button";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.innerHTML = `
      <span class="speaker-more" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M12 5v14M5 12h14"/></svg>
      </span>
      <span class="speaker-photo">
        ${sp.photo ? `<img src="assets/speakers/${sp.photo}" alt="${sp.name}" loading="lazy">` : PLACEHOLDER}
      </span>
      <span class="speaker-meta">
        <span class="nm">${sp.name}</span>
        <span class="co">${[sp.role, sp.company].filter(Boolean).join(", ")}</span>
      </span>`;
    // haystack for the search box, built once rather than on every keystroke
    btn.dataset.find = fold([sp.name, sp.role, sp.company, sp.partner].filter(Boolean).join(" "));
    btn.addEventListener("click", () => openLB(i));
    grid.appendChild(btn);
  });

  /* ---------- speaker search ----------
     Fifty-odd cards is past the point where scanning works, so filter on
     name, role and company. Accents are folded, so "rone" finds Roné and
     "andre" finds André. */
  const sInput = $("#speakerSearch");
  const sClear = $("#speakerSearchClear");
  const sCount = $("#speakerCount");
  const sEmpty = $("#speakerEmpty");
  const cards  = () => $$(".speaker", grid);

  function layout(visible) {
    // the lone card on a short final row looks stranded hard left, so centre it
    cards().forEach(c => { c.style.gridColumn = ""; });
    if (visible.length > cols && visible.length % cols === 1) {
      visible[visible.length - 1].style.gridColumn = String(Math.ceil(cols / 2));
    }
  }

  function runSearch() {
    const q = fold(sInput.value.trim());
    const visible = [];
    cards().forEach(c => {
      const hit = !q || (c.dataset.find || "").includes(q);
      c.classList.toggle("is-filtered", !hit);
      // a card revealed by a search may never have crossed the observer
      if (hit) { c.classList.add("in"); visible.push(c); }
    });
    layout(visible);
    const n = visible.length, total = cards().length;
    sCount.textContent = q
      ? `${n} of ${total} ${n === 1 ? "speaker" : "speakers"}`
      : `${total} speakers`;
    sEmpty.hidden = n > 0;
    sClear.hidden = !sInput.value;
  }

  if (sInput) {
    sInput.addEventListener("input", runSearch);
    sInput.addEventListener("keydown", e => {
      if (e.key === "Escape" && sInput.value) { sInput.value = ""; runSearch(); }
    });
    sClear.addEventListener("click", () => {
      sInput.value = ""; runSearch(); sInput.focus();
    });
    runSearch();
  }

  /* ---------- lightbox ---------- */
  const lb = $("#lb"), lbPhoto = $("#lbPhoto");
  let lastFocus = null;

  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  /* Blank line = new paragraph. [text](https://url) = link.
     Everything is escaped first, so only these two forms produce markup. */
  function renderBio(text) {
    return String(text).trim().split(/\n\s*\n/).map(para => {
      const body = esc(para.replace(/\s*\n\s*/g, " ").trim())
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
          '<a href="$2" target="_blank" rel="noopener">$1</a>');
      return `<p>${body}</p>`;
    }).join("");
  }

  function openLB(i) {
    const sp = ordered[i];        // must be the sorted list the cards were built from
    lbPhoto.innerHTML = sp.photo
      ? `<img src="assets/speakers/${sp.photo}" alt="${esc(sp.name)}">`
      : PLACEHOLDER;
    $("#lbName").textContent = sp.name;
    $("#lbRole").textContent = sp.role;
    $("#lbCo").textContent   = sp.company;
    /* Some speakers appear courtesy of a distributor rather than their own
       firm, so the line only renders when that relationship exists. */
    const lbPartner = $("#lbPartner");
    lbPartner.textContent = sp.partner ? `Speaking in partnership with ${sp.partner}` : "";
    lbPartner.hidden = !sp.partner;
    $("#lbBio").innerHTML    = renderBio(sp.bio);

    lastFocus = document.activeElement;
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add("open"));
    document.body.style.overflow = "hidden";
    $("#lbClose").focus();
  }
  function closeLB() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => { lb.hidden = true; }, 380);
    if (lastFocus) lastFocus.focus();
  }
  $("#lbClose").addEventListener("click", closeLB);
  lb.addEventListener("click", e => { if (e.target === lb) closeLB(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (lb.classList.contains("open")) closeLB(); closeMenu(); }
  });

  /* ---------- countdown timers ----------
     Target dates live on the data-countdown attribute in index.html
     (ISO 8601 with the +02:00 SAST offset, so it is correct for
     visitors in any time zone).                                     */
  const UNITS = [["days", "Days"], ["hours", "Hours"], ["mins", "Mins"], ["secs", "Secs"]];

  $$("[data-countdown]").forEach(cd => {
    const target = new Date(cd.dataset.countdown).getTime();
    const city   = cd.dataset.city || "the Forum";
    const box    = $(".cd-units", cd);
    const cells  = {};

    UNITS.forEach(([key, label]) => {
      const el = document.createElement("div");
      el.className = "cd-unit";
      el.innerHTML = `<b>--</b><i>${label}</i>`;
      box.appendChild(el);
      cells[key] = el;
    });

    let prev = {};

    function tick() {
      let diff = target - Date.now();

      if (diff <= 0) {
        box.innerHTML = `<p class="cd-live">${city} is under way</p>`;
        clearInterval(handle);
        return;
      }

      const s = Math.floor(diff / 1000);
      const v = {
        days:  Math.floor(s / 86400),
        hours: Math.floor(s / 3600) % 24,
        mins:  Math.floor(s / 60) % 60,
        secs:  s % 60
      };

      UNITS.forEach(([key]) => {
        if (prev[key] === v[key]) return;
        const cell = cells[key];
        $("b", cell).textContent = key === "days"
          ? String(v[key])
          : String(v[key]).padStart(2, "0");
        if (!reduce && prev[key] !== undefined) {
          cell.classList.remove("tick");
          void cell.offsetWidth;
          cell.classList.add("tick");
        }
        prev[key] = v[key];
      });

      cd.setAttribute("aria-label",
        `${v.days} days, ${v.hours} hours and ${v.mins} minutes until ${city}`);
    }

    tick();
    const handle = setInterval(tick, 1000);
  });

  /* ---------- 2026 highlights video ----------
     Click-to-play facade. The Vimeo player is only inserted once the visitor
     presses play, so no third-party request or cookie occurs on page load. */
  const playBtn = $(".video-play");
  if (playBtn) {
    playBtn.addEventListener("click", () => {
      const id = playBtn.dataset.vimeo;
      const frame = document.createElement("iframe");
      frame.className = "video-frame";
      frame.src = `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`;
      frame.title = "The Investment Forum 2026 highlights";
      frame.allow = "autoplay; fullscreen; picture-in-picture";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.setAttribute("allowfullscreen", "");
      playBtn.replaceWith(frame);
      frame.focus();

      if (typeof window.gtag === "function") {
        window.gtag("event", "video_play", { video_title: "Investment Forum 2026 highlights" });
      }
    }, { once: true });
  }

  /* ---------- scroll reveals ----------
     A fractional threshold cannot be met by an element taller than the
     viewport divided by that fraction, so trigger on the first pixel. */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
  $$(".rv").forEach(el => io.observe(el));

})();


/* =========================================================
   AGENDA
   Day switch, speaker bios, and the print-to-PDF button.
   Kept outside the main IIFE above: it only touches #agenda, and the one
   thing it borrows from the speakers grid — the bio lightbox — it reaches
   by clicking that card rather than by sharing state.
   ========================================================= */
(function () {
  var tabs = [document.getElementById("agTab1"), document.getElementById("agTab2")];
  var pans = [document.getElementById("agDay1"), document.getElementById("agDay2")];
  if (!tabs[0] || !pans[0]) return;

  function show(i) {
    tabs.forEach(function (t, n) {
      t.classList.toggle("on", n === i);
      t.setAttribute("aria-selected", String(n === i));
    });
    pans.forEach(function (p, n) { p.hidden = n !== i; });
    pans[i].classList.add("in");
  }
  tabs.forEach(function (t, i) { t.addEventListener("click", function () { show(i); }); });

  /* The PDF is produced by the browser from the live page, so it is current by
     construction — there is no stored file to regenerate when the agenda
     changes. Avatars are lazy-loaded and a browser prints only what has
     loaded, so force them in first or the PDF comes out full of blanks. */
  var pdf = document.getElementById("agPdf");
  if (pdf) pdf.addEventListener("click", function () {
    var imgs = [].slice.call(document.querySelectorAll("#agenda .ag-av img"));
    var pending = imgs.filter(function (i) { return !i.complete || !i.naturalWidth; });
    if (!pending.length) { window.print(); return; }
    pdf.classList.add("is-busy");
    var left = pending.length, done = false;
    function go() { if (done) return; done = true; pdf.classList.remove("is-busy"); window.print(); }
    pending.forEach(function (i) {
      i.loading = "eager";
      var tick = function () { if (--left <= 0) go(); };
      i.addEventListener("load", tick, { once: true });
      i.addEventListener("error", tick, { once: true });
      if (!i.getAttribute("src")) tick();
    });
    setTimeout(go, 4000);
  });

  /* Reuse the speakers grid's own lightbox rather than rebuilding it. A
     programmatic .click() does not move focus, so Escape still returns the
     reader to the agenda row they came from. */
  document.querySelectorAll(".ag-plink").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var want = btn.getAttribute("data-sp");
      var card = [].find.call(document.querySelectorAll("#speakerGrid .speaker"), function (c) {
        var n = c.querySelector(".nm");
        return n && n.textContent.trim() === want;
      });
      if (card) card.click();
    });
  });
})();
