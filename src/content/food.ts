/* The food menu. Prices are in CAD. */

import type { MenuCategory, MenuOptions } from '#/content/drinks'

export type Food = {
  restaurant: string
  currency: string
  categories: Array<MenuCategory>
  options: MenuOptions
}

export const FOOD: Food = {
  restaurant: 'Deux22',
  currency: 'CAD',
  categories: [
    {
      name: 'Picoteo',
      items: [
        { name: 'Sopa du moment', price: 6 },
        {
          name: 'Guacamole',
          description: 'Servi avec chips de maïs et salsa de tomates.',
          variants: [
            { label: 'petite', price: 8 },
            { label: 'grande', price: 13 },
          ],
        },
        {
          name: 'Ailes de poulet',
          description: 'Servies avec crème sûre à la lime.',
          variants: [
            { label: '6 pour', price: 12 },
            { label: '12 pour', price: 20 },
          ],
        },
      ],
    },
    {
      name: 'Pizza mexicaine',
      items: [
        {
          name: 'Mexicaine',
          description:
            'Tortilla de blé 10 pouces, sauce poivron, mélange de fromages (Mozza, cheddar, monterey jack & Oaxaca), poivrons, tomates cerises, avocat, oignons marinés & coriandre.',
          price: 20,
          addOns: 'ajouteDeLAmour',
        },
      ],
    },
    {
      name: 'Nachos',
      items: [
        {
          name: 'Nachos',
          description:
            'Servis avec crème sûre et guacamole. Chips de maïs, salsa de tomates, mélange de fromages, oignons et jalapeños marinés.',
          variants: [
            { label: 'petit', price: 16 },
            { label: 'grand', price: 20 },
          ],
          addOns: 'ajouteDeLAmour',
        },
      ],
    },
    {
      name: 'Comida',
      items: [
        {
          name: 'Ceviche',
          description:
            'Protéine du moment, Leche de Tigre (lime, tequila Altos) au maïs, concombre, avocat & coriandre. Servi sur toastadas.',
          price: 21,
        },
        {
          name: 'Tamales de quinoa',
          description:
            'Salade tiède de crevettes et quinoa, poivrons, piments doux, oignons, céleris & tomates raisins, salsa verde & chimichurri.',
          price: 21,
        },
        {
          name: 'Gravlax de saumon',
          description:
            'Avocat, pico de gallo & pousses de coriandre. Servi avec chips de maïs et salade de chou.',
          price: 21,
        },
        {
          name: 'Empanadas (2)',
          description:
            'Porc braisé, fromage Feta, olives et pommes de terre. Servies avec salade & ketchup maison.',
          price: 22,
        },
        {
          name: 'Burger végétarien',
          description:
            'Boulette de jacquier, protéine de blé, salade de chou, avocat, mélange de fromages, crème sûre et jalapeños marinés. Servi avec salade, chips & guacamole.',
          price: 22,
        },
        {
          name: 'Enchiladas',
          description:
            'Tortillas de maïs, poulet, fromage, frijoles, salsa verde, salsa rouge et crème sûre.',
          price: 22,
          spicy: true,
        },
      ],
    },
    {
      name: 'Burritos',
      note: 'Servis avec salade et le choix entre gallo pinto ou chips & guacamole',
      items: [
        {
          name: 'Végé',
          description:
            'Tofu mariné, salsa de tomates, mélange de fromages (mozzarella, feta & cheddar), maïs, poivrons et oignons verts.',
          price: 21,
        },
        {
          name: 'Carne',
          description:
            'Guacamole, mélange de fromages, gallo pinto & sauce chipotle.',
          price: 22,
          choices: ['proteines'],
        },
      ],
    },
    {
      name: 'Tacos',
      note: 'Servis avec salade et légumes marinés',
      items: [
        {
          name: 'Tacos',
          description: 'Trois (3) tacos souples de maïs sans fromage.',
          price: 19,
          choices: ['proteines', 'garnitures'],
        },
        {
          name: 'Gringas',
          description: 'Trois (3) tacos souples de maïs avec fromage.',
          price: 22,
          choices: ['proteines', 'garnitures'],
        },
      ],
    },
    {
      name: 'Quesadillas',
      note: 'Servis avec salade et le choix entre gallo pinto ou chips & guacamole',
      items: [
        {
          name: 'Poulet',
          description:
            'Tortilla de blé, bacon, oignons marinés, jalapeños, mélange de fromages, accompagné de crème sûre.',
          price: 23,
        },
        {
          name: 'Boeuf',
          description:
            'Tortilla de blé, oignons caramélisés, piments bananes et mélange de fromages, accompagné de crème sûre.',
          price: 23,
        },
        {
          name: 'Fromage',
          description:
            'Tortilla de blé, fromage Oaxaca, piments marinés, accompagné de guacamole.',
          price: 20,
        },
      ],
    },
    {
      name: 'Dessert',
      items: [{ name: 'Postre', description: 'Douceur du moment.', price: 7 }],
    },
  ],
  options: {
    proteines: [
      { name: 'Carnitas', description: 'Porc caramélisé' },
      { name: 'Barbacoa', description: 'Boeuf braisé' },
      { name: 'Pollo', description: 'Hauts de cuisse rôtis' },
      { name: 'Pescado', description: "Aiglefin en croûte d'épices" },
      { name: 'Chorizo', description: 'Saucisse de porc maison' },
      { name: 'Tofu', description: 'Assaisonné et mariné' },
    ],
    garnitures: [
      {
        name: 'Salsa fresca',
        description:
          'Ananas grillés, concombres, radis, poivrons, oignons, crème sûre.',
      },
      {
        name: 'Pico de gallo',
        description: 'Tomates, oignons rouges, échalotes, avocat & crème sûre.',
      },
      {
        name: 'Frijoles',
        description:
          'Haricots rôtis, oignons blancs, coriandre, jus de lime & citron.',
      },
    ],
    ajouteDeLAmour: {
      label: "Ajoute de l'amour à ton nachos ou à ta pizza",
      price: 4.5,
      choices: ['Porc', 'Boeuf', 'Poulet', 'Chorizo', 'Tofu', 'Bacon'],
    },
  },
}
