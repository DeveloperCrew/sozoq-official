import type { CaseStudyData } from "@/types";

const IMG = "/assets/images";

export const CASE_STUDIES: Record<string, CaseStudyData> = {
  fitside: {
    brand: "Fitside",
    metaTitle: "Fitside – E-Commerce Website | Sozoq",
    metaDescription:
      "A fresh fit. A fresh digital experience. How Sozoq built a modern e-commerce storefront for the clothing brand Fitside.",
    title: "A fresh fit. A fresh digital experience.",
    // strings render as-is, { caps } renders upper-cased (as in the Figma)
    intro: [
      "We teamed up with ",
      { caps: "Fitside" },
      " to bring its fashion identity to the web. The mission? Build a modern e-commerce storefront that looks sharp, feels intuitive, and gives the brand room to grow.",
    ],
    meta: [
      { term: "Service", value: "E-Commerce Website" },
      { term: "Industry", value: "Clothing Brand" },
      { term: "Duration", value: "6 Weeks" },
    ],
    hero: {
      src: `${IMG}/mock_up.webp`,
      alt: "Fitside public homepage, captured 12 September 2026",
    },
    summary: [
      {
        term: "The brief",
        text: "Create a digital storefront that puts the products in the spotlight without making shopping feel like a treasure hunt.",
      },
      {
        term: "Our part",
        text: "Brand experience, UI/UX design, visual direction, and website development.",
      },
      {
        term: "The scope",
        text: "Interface design, responsive layouts, product presentation, and front-end and back-end implementation.",
      },
      {
        term: "The live experience",
        live: {
          pre: "Explore ",
          caps: "Fitside",
          mid: " at ",
          label: "fitside.vercel.app",
          href: "https://fitside.vercel.app",
          post: ".",
        },
      },
    ],
    // `layout`: single (880 × 607) · tall (880 × 729) · grid (2 × 2 with captions) · none
    sections: [
      {
        id: "starting-point",
        label: "The starting point",
        title: "A brand needs more than a pretty URL.",
        body: [
          "A great brand deserves a website that lives up to it.",
          "Fitside needed a digital storefront that could bring its identity online while making the shopping experience straightforward. We approached the project with one goal: create a website where the design catches your eye and the experience keeps things moving.",
        ],
        layout: "none",
        first: true,
      },
      {
        id: "product-approach",
        label: "The product approach",
        title: "Good design. Zero unnecessary drama.",
        body: [
          "Before getting into the code, we focused on how the website should look, feel, and function.",
          "The priority was to establish a clear visual hierarchy, organise the content, and create an interface that guides visitors naturally from the first impression to product discovery.",
          "No clutter for the sake of looking fancy. Every section needs a reason to exist.",
        ],
        layout: "single",
        lead: true, // 48px top padding in the Figma
        figures: [
          {
            src: `${IMG}/layout.webp`,
            alt: "Fitside product card, delivery address form and cart item",
          },
        ],
      },
      {
        id: "art-direction",
        label: "Art direction",
        title: "Let the fits do the talking.",
        body: [
          "Every visual choice has a job. The typography sets the tone, the layout creates breathing room, and the product imagery gets its moment in the spotlight.",
          "The goal? A storefront that feels like a fashion brand, not another cookie-cutter online shop.",
        ],
        layout: "grid",
        figures: [
          {
            src: `${IMG}/model-1.webp`,
            alt: "Model in a cream varsity-style hoodie and olive cargo pants",
            caption:
              "Cream varsity hoodie with olive cargo pants: a relaxed, everyday look.",
          },
          {
            src: `${IMG}/model-2.webp`,
            alt: "Model in a navy-striped half-zip sweater and wide-leg jeans",
            caption:
              "Navy-striped half-zip with wide-leg denim: classic stripes, modern fit.",
          },
          {
            src: `${IMG}/model-3.webp`,
            alt: "Model in a black hoodie, white cargo pants and sunglasses",
            caption:
              "Black hoodie with white cargo pants: a clean, high-contrast streetwear look.",
          },
          {
            src: `${IMG}/model-4.webp`,
            alt: "Model in a cream jacket with a printed landscape motif",
            caption:
              "Printed landscape jacket over a knit: the statement piece of the set.",
          },
        ],
      },
      {
        id: "design-development",
        label: "Design & development",
        title: "From Figma vibes to browser reality.",
        body: [
          "A design looks great in a mockup. Making it work on a real screen? That's where things get interesting.",
          "We translated the visual direction into a working web interface, bringing layouts, typography, spacing, and interactive elements together in the browser.",
          "The focus was on keeping the implemented experience consistent with the design while making the interface practical to use and easier to maintain.",
        ],
        layout: "toggle",
        // "Wireframe" ⇄ "Full colour" switch (same as Figma). Files: case-fitside-wireframe.png / case-fitside-colour.png
        toggle: {
          colour: {
            src: `${IMG}/case-fitside-colour.webp`,
            alt: "Fitside product page in full colour",
          },
          wireframe: {
            src: `${IMG}/case-fitside-wireframe.webp`,
            alt: "Fitside product page as a grey wireframe",
          },
          defaultColour: false,
        },
      },
      {
        id: "the-build",
        label: "The Build",
        title: "One website. Multiple screen sizes.",
        body: [
          "Your customers aren't all shopping from the same device, so the experience shouldn't depend on one.",
          "We considered responsive layouts and adaptable content presentation to help the website work across different screen sizes.",
          "From layout proportions to readable content and accessible controls, the details matter. Because a website that looks good only on your laptop is only doing half the job.",
        ],
        layout: "tall",
        tail: true, // grid row is 48px taller than the image in the Figma
        figures: [
          {
            src: `${IMG}/collections_image.webp`,
            alt: "Fitside site on screen – making the next action obvious",
          },
        ],
      },
      {
        id: "under-the-hood",
        label: "Under the hood",
        title: "Pretty on the outside. Thought through on the inside.",
        body: [
          "A polished website needs more than good visuals. Its interface should also have a sensible structure.",
          "The development approach focuses on consistent layout patterns, reusable interface elements, and predictable behaviour. These foundations help keep the website organised as the experience evolves.",
          "The aim is simple: make the code support the design, not fight it.",
        ],
        layout: "none",
      },
      {
        id: "final-build",
        label: "The final build",
        title: "From design files to the real deal.",
        body: [
          "The result is a live storefront that gives Fitside a dedicated digital presence and brings its brand experience into the browser.",
          "It's where visual design meets practical implementation—and where the idea finally becomes something people can explore.",
          "Less mockup. More make it real.",
        ],
        layout: "none",
      },
      {
        id: "whats-next",
        label: "What's next?",
        // no heading in the Figma – the label itself is the title
        body: [
          "The web is never really done, and that's a good thing.",
          "Performance checks, usability testing, responsive refinements, and feedback from real shoppers can help identify what to improve next.",
          "The goal is to keep making the experience smoother as the brand grows.",
        ],
        layout: "none",
        lead: true,
        last: true,
      },
    ],
  },
  mealbox: {
    brand: "Meal Box",
    metaTitle: "Mealbox – Recipe App | Sozoq",
    metaDescription:
      "Got ingredients? We've got ideas. How Sozoq designed MealBox, a recipe discovery and grocery shopping experience in one app.",
    title: "Got ingredients? We've got ideas.",
    intro: [
      "MealBox brings recipe discovery, meal planning, and grocery shopping together in one experience. Find something delicious to cook, check what ingredients you're missing, and shop for everything you need without jumping between apps.",
    ],
    meta: [
      { term: "Service", value: "UI/UX Design" },
      { term: "Industry", value: "Food and Quick Commerce" },
      { term: "Duration", value: "4 Weeks" },
    ],
    hero: {
      src: `${IMG}/mealbox-hero.webp`,
      alt: "MealBox recipe app screens on two phones",
    },
    summary: [
      {
        term: "The Challenge",
        text: "Deciding what to cook is hard enough. Finding a recipe, checking ingredients, and shopping for missing groceries shouldn't feel like three different missions.",
      },
      {
        term: "Our part",
        text: "Product Strategy · UI/UX Design · Interface Design",
      },
      {
        term: "The scope",
        text: "Recipe discovery, ingredient-based search, smart filters, nutritional information, grocery shopping, and ingredient selection.",
      },
    ],
    sections: [
      {
        id: "starting-point",
        label: "The starting point",
        title: "Recipe found. Three ingredients missing. Now what?",
        body: [
          "Finding a recipe is only half the battle. You still need to check your kitchen, figure out what's missing, and head to the grocery store.",
          "MealBox connects these steps, helping users go from recipe inspiration to ingredient shopping in a more convenient way.",
        ],
        layout: "none",
        first: true,
      },
      {
        id: "product-decision",
        label: "The product decision",
        title: "One craving. One recipe. One shopping list.",
        body: [
          "We explored a connected experience where users can discover recipes based on ingredients they already have or search for something specific.",
          "Once they've found their dish, they can identify missing ingredients and move towards grocery shopping without starting the process all over again.",
          "The idea is simple: connect what people want to cook with what they need to buy.",
        ],
        layout: "single",
        lead: true,
        figures: [
          {
            src: `${IMG}/mealbox-decision.webp`,
            alt: "MealBox product card, delivery form and cart item",
          },
        ],
      },
      {
        id: "design-direction",
        label: "The design direction",
        title: "Fresh ideas. Fresh ingredients. Zero clutter.",
        body: [
          "MealBox needed an interface that could bring two different experiences together: exploring food and shopping for groceries.",
          "We focused on clear navigation, organised content, and an intuitive visual hierarchy to make both experiences feel like parts of the same product.",
        ],
        layout: "none",
      },
      {
        id: "concept-to-interface",
        label: "From concept to interface",
        title: "Two experiences. One hungry user.",
        body: [],
        list: {
          intro:
            "The product brings recipe discovery and grocery shopping into a connected journey.",
          items: [
            {
              term: "Discover",
              text: "Explore recipes using ingredients, preferences, and filters.",
            },
            {
              term: "Plan",
              text: "Review recipe details and identify the ingredients needed.",
            },
            {
              term: "Shop",
              text: "Browse the required groceries and select the items to purchase.",
            },
            {
              term: "Prepare",
              text: "Get everything ready for the cooking adventure.",
            },
          ],
          outro:
            "Each step helps users move closer to their goal without unnecessary friction.",
        },
        layout: "grid",
        figures: [
          {
            src: `${IMG}/mealbox-art-1.webp`,
            alt: "MealBox Discover screen",
            caption: "Discover",
          },
          {
            src: `${IMG}/mealbox-art-2.webp`,
            alt: "MealBox Plan screen",
            caption: "Plan",
          },
          {
            src: `${IMG}/mealbox-art-3.webp`,
            alt: "MealBox Shop screen",
            caption: "Shop",
          },
          {
            src: `${IMG}/mealbox-art-4.webp`,
            alt: "MealBox Prepare screen",
            caption: "Prepare",
          },
        ],
      },
      {
        id: "experience",
        label: "The experience",
        title: "Find the recipe. Grab the groceries. Get cooking.",
        body: [
          "MealBox is designed to make the journey from inspiration to preparation feel effortless.",
          "Users can discover recipes, explore nutritional information, identify missing ingredients, and shop for groceries within the broader experience.",
          "No more finding the perfect recipe only to realise you're missing half the ingredients.",
        ],
        layout: "none",
      },
      {
        id: "design-development",
        label: "Design & development",
        title: "Good food starts with a good flow.",
        body: [
          "Bringing recipes and grocery shopping together requires more than putting two features on the same screen.",
          "We approached the experience around a connected user journey, with clear information architecture and consistent interface patterns to make moving between discovery and shopping feel natural.",
        ],
        layout: "single",
        figures: [
          {
            src: `${IMG}/mealbox-flow.webp`,
            alt: "MealBox on desktop and mobile",
          },
        ],
      },
      {
        id: "final-build",
        label: "The final build",
        title: "Your kitchen's new favourite sidekick.",
        body: [
          "MealBox combines recipe discovery and grocery shopping into one food-focused experience, helping users find inspiration, plan what they need, and shop for missing ingredients.",
        ],
        layout: "none",
      },
      {
        id: "whats-next",
        label: "What's next?",
        title: "From grocery lists to smarter meal planning.",
        body: [
          "The experience could evolve with personalised recommendations, saved grocery lists, smarter meal planning, and more tailored shopping suggestions.",
          "The bigger vision? Make deciding what to cook—and getting everything ready to cook it—feel like one seamless experience.",
        ],
        layout: "none",
        last: true,
      },
    ],
  },
  /* ---- fitside – E Com Dashboard (Figma node 3895:4497, "fitside Dashboard") ---- */
  "fitside-dashboard": {
    brand: "Fitside Dashboard",
    metaTitle: "Fitside – E-Commerce Dashboard | Sozoq",
    metaDescription:
      "Behind every great storefront is a little organised chaos. How Sozoq designed and built the admin dashboard for the clothing brand Fitside.",
    title: "Behind every great storefront is a little organised chaos.",
    intro: [
      "The storefront is where customers shop. The admin dashboard is where the magic gets managed. We approached Fitside's admin experience with a focus on simplifying store operations through a structured, easy-to-navigate interface.",
    ],
    meta: [
      { term: "Service", value: "E-Commerce Website" },
      { term: "Industry", value: "Clothing Brand" },
      { term: " Duration", value: "8 Weeks" },
    ],
    // laptop scene + masked screen (same mock-up as the Workley page)
    hero: {
      src: `${IMG}/dashboard-hero.webp`,
      alt: "Fitside dashboard on a Mac Studio",
    },
    summary: [
      {
        term: "The Challenge",
        text: "Managing an online store shouldn't feel like juggling a hundred tabs. The goal was to bring essential store management tasks into one organised workspace.",
      },
      {
        term: "Our part",
        // double spaces around "&" are in the Figma text (rendered with pre-wrap)
        text: "UI/UX Design · Dashboard Design  &  Development",
      },
      {
        term: "The scope",
        text: "Dashboard interface, data presentation, store management workflows, and admin experience.",
      },
    ],
    sections: [
      {
        id: "starting-point",
        label: "The starting point",
        title: "Selling is the fun part. Managing everything? Not always.",
        body: [
          "Behind every product listing and customer order is a whole lot of information to keep track of.",
          "The challenge was to create an admin experience that makes store operations easier to navigate, helping administrators access important information without getting lost in the details.",
        ],
        layout: "none",
        first: true,
      },
      {
        id: "approach",
        label: "The approach",
        title: "Less hunting. More handling.",
        body: [
          "We focused on organising the dashboard around clear information hierarchy, intuitive navigation, and easily scannable data.",
          "The idea was simple: put the right information in the right place, reduce unnecessary complexity, and make everyday management tasks easier to access.",
        ],
        layout: "single",
        lead: true,
        figures: [
          {
            src: `${IMG}/dashboard-approach.webp`,
            alt: "Fitside dashboard overview",
          },
        ],
      },
      {
        id: "interface",
        label: "The interface",
        title: "All the important stuff. One home.",
        body: [
          "A dashboard should answer questions before administrators have to go looking for them.",
          "We approached the interface with a structured layout that gives key information its own space and keeps navigation consistent across the experience.",
          "The result is an interface designed to make store management feel more organised and less overwhelming.",
        ],
        layout: "single",
        figures: [
          {
            src: `${IMG}/dashboard-interface.webp`,
            alt: "Fitside dashboard interface",
          },
        ],
      },
      {
        id: "experience",
        label: "The experience",
        title: "Products, orders, and everything in between.",
        body: [
          "E-commerce management involves multiple moving parts. The interface needs to make switching between tasks feel natural rather than turning every action into a mini adventure.",
          "The design focuses on clear navigation, consistent layouts, and readable information so administrators can move through their workflows with less friction.",
        ],
        layout: "single",
        figures: [
          {
            src: `${IMG}/dashboard-experience.webp`,
            alt: "Fitside dashboard products and orders screen",
          },
        ],
      },
      {
        id: "under-the-hood",
        label: "Under the hood",
        title: "Organised on screen. Thoughtful behind the scenes.",
        body: [
          "A good admin dashboard is more than a collection of cards and charts. Its structure needs to support the way information is organised and how administrators interact with it.",
          "We focused on a consistent interface system, reusable design patterns, and a layout that can accommodate different types of operational information.",
          "The goal? A dashboard that feels cohesive today and is easier to extend tomorrow.",
        ],
        layout: "none",
      },
      {
        id: "final-build",
        label: "The final build",
        title: "From storefront to control room.",
        body: [
          "The admin dashboard brings the operational side of Fitside into a dedicated workspace, giving the store a foundation for managing its e-commerce activities.",
          "It's not the flashy side of fashion—but it's the side that helps keep everything moving.",
        ],
        layout: "none",
      },
      {
        id: "whats-next",
        label: "What's next?",
        title: "Better systems. Smoother operations.",
        body: [
          "As the store evolves, the dashboard can evolve with it. Further improvements could include more detailed reporting, smarter inventory insights, and streamlined administrative workflows.",
          "Because the best dashboard isn't the one with the most charts. It's the one that makes the work easier.",
        ],
        layout: "none",
      },
    ],
  },
};
