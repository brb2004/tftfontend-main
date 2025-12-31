import React from "react";

export default function LittleBuddyBotLinks() {
  const links = [
    // System tables
    { label: "Encounter Odds", href: "https://www.littlebuddybot.com/tft-encounter-odds" },
    { label: "Shop Odds", href: "https://www.littlebuddybot.com/tft-shop-odds" },
    { label: "Augment Odds", href: "https://www.littlebuddybot.com/tft-augment-odds" },
    { label: "Carousel Odds", href: "https://www.littlebuddybot.com/tft-carousel-odds" },
    { label: "Player Damage", href: "https://www.littlebuddybot.com/tft-player-damage" },
    { label: "Loot Orb Contents", href: "https://www.littlebuddybot.com/tft-loot-orb-contents" },
    { label: "Loot Distribution System", href: "https://www.littlebuddybot.com/tft-loot-distribution-system" },
    { label: "Loot Subscription", href: "https://www.littlebuddybot.com/tft-loot-subscription" },
    { label: "Scuttle Puddle", href: "https://www.littlebuddybot.com/tft-scuttle-puddle" },

    // Augment tables
    { label: "Augment Tables", href: "https://www.littlebuddybot.com/tft-augment-tables" },
    { label: "Call to Chaos", href: "https://www.littlebuddybot.com/tft-call-to-chaos" },
    { label: "Chaos Magic", href: "https://www.littlebuddybot.com/tft-chaos-magic" },
    { label: "Care Package", href: "https://www.littlebuddybot.com/tft-care-package" },
    { label: "Treasure Hunt", href: "https://www.littlebuddybot.com/tft-treasure-hunt" },
    { label: "Golden Egg", href: "https://www.littlebuddybot.com/tft-golden-egg" },
    { label: "Magic Roll", href: "https://www.littlebuddybot.com/tft-magic-roll" },
    { label: "Slightly Magic Roll", href: "https://www.littlebuddybot.com/tft-slightly-magic-roll" },

    // Trait tables
    { label: "Trait Tables", href: "https://www.littlebuddybot.com/tft-trait-tables" },
    { label: "Ixtal Loot", href: "https://www.littlebuddybot.com/ixtal" },
    { label: "Bilgewater Shop & Items", href: "https://www.littlebuddybot.com/bilgewater" },
    { label: "Tahm Kench (Glutton)", href: "https://www.littlebuddybot.com/tahm-kench-glutton" },
    { label: "Piltover Modules", href: "https://www.littlebuddybot.com/piltover" },
    { label: "Xerath Ascendant Charms", href: "https://www.littlebuddybot.com/xerath-ascendant" },
    { label: "Ryze Rune Mage", href: "https://www.littlebuddybot.com/ryze" },
    { label: "Prismatic Traits", href: "https://www.littlebuddybot.com/tft-prismatic-traits" },
    { label: "Ixtal Quests", href: "https://www.littlebuddybot.com/ixtal-quests" },
    { label: "Augment Offer Rules", href: "https://www.littlebuddybot.com/tft-augments" },
    // Other
    { label: "Emblem Recipes", href: "https://www.littlebuddybot.com/tft-emblem-recipes" },
    { label: "Roles / Classes", href: "https://www.littlebuddybot.com/tft-roles-classes" },
    { label: "Patch Schedule", href: "https://www.littlebuddybot.com/set-16-patch-schedule" },
  ];

  return (
    <div>
      <h2>Little Buddy Bot Table Links</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
