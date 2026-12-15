/* The bar menu. Prices are in CAD. */

export type MenuVariant = { label: string; price: number }

export type MenuItem = {
  name: string
  brand?: string
  description?: string
  note?: string
  /** Single price; null means "PM" (market price), see priceNote */
  price?: number | null
  priceNote?: string
  variants?: Array<MenuVariant>
  /** Food only: lists of options the guest picks from (see MenuOptions) */
  choices?: Array<'proteines' | 'garnitures'>
  /** Food only: the paid extra that can be added */
  addOns?: 'ajouteDeLAmour'
  spicy?: boolean
}

export type MenuOption = { name: string; description: string }

/** Shared option lists the food items point to */
export type MenuOptions = {
  proteines: Array<MenuOption>
  garnitures: Array<MenuOption>
  ajouteDeLAmour: { label: string; price: number; choices: Array<string> }
}

export type MenuCategory = {
  name: string
  note?: string
  items: Array<MenuItem>
}

export type Menu = {
  restaurant: string
  currency: string
  happyHour: {
    days: string
    start: string
    end: string
    discountPercent: number
  }
  categories: Array<MenuCategory>
}

export const MENU: Menu = {
  restaurant: 'Deux22',
  currency: 'CAD',
  happyHour: {
    days: 'tous les jours',
    start: '15:00',
    end: '18:00',
    discountPercent: 22,
  },
  categories: [
    {
      name: 'Bières',
      items: [
        {
          name: 'Lager',
          brand: 'Deux22',
          variants: [
            { label: 'petit', price: 5.5 },
            { label: 'grand', price: 8 },
          ],
        },
        {
          name: 'Lager mexicaine',
          brand: 'TDD',
          variants: [
            { label: 'petit', price: 6.25 },
            { label: 'grand', price: 9.25 },
          ],
        },
        {
          name: 'Blanche',
          brand: 'Natur Troüble',
          variants: [
            { label: 'petit', price: 6.25 },
            { label: 'grand', price: 9.25 },
          ],
        },
        {
          name: 'Rousse',
          brand: 'Rubis Red',
          variants: [
            { label: 'petit', price: 6.25 },
            { label: 'grand', price: 9.25 },
          ],
        },
        {
          name: 'IPA',
          brand: 'Superpause',
          variants: [
            { label: 'petit', price: 6.25 },
            { label: 'grand', price: 9.25 },
          ],
        },
        {
          name: 'Stout',
          brand: "Sang d'encre",
          variants: [
            { label: 'petit', price: 6.25 },
            { label: 'grand', price: 9.25 },
          ],
        },
        {
          name: 'Pale ale sure',
          brand: 'Hully Gully',
          variants: [
            { label: 'petit', price: 6.25 },
            { label: 'grand', price: 9.25 },
          ],
        },
        {
          name: 'NEIPA',
          brand: 'Boréale',
          variants: [
            { label: 'petit', price: 6.5 },
            { label: 'grand', price: 9.5 },
          ],
        },
        {
          name: 'Cidre',
          brand: 'McKeown',
          variants: [
            { label: 'petit', price: 6.5 },
            { label: 'grand', price: 9.5 },
          ],
        },
        {
          name: 'Bière en rotation',
          brand: 'TDD',
          price: null,
          priceNote: 'PM',
        },
        { name: 'Sol (bouteille)', price: 7.5 },
        { name: 'Miller High Life (bouteille)', price: 7.5 },
      ],
    },
    {
      name: 'Bières sans alcool',
      items: [
        { name: 'Heineken 0 (bouteille)', price: 7.5 },
        { name: 'Petite Pause', description: 'Grands Bois - IPA', price: 8.5 },
        { name: 'Simple de même', description: 'La Souche - Gose', price: 8.5 },
        {
          name: 'Boréale',
          description: 'Blonde / IPA / Sure framboise',
          price: 8.5,
        },
      ],
    },
    {
      name: 'Tequila',
      items: [
        {
          name: 'Jose Cuervo Especial',
          variants: [{ label: 'Silver', price: 4 }],
        },
        {
          name: '1800',
          variants: [
            { label: 'Blanco', price: 7 },
            { label: 'Reposado', price: 8 },
          ],
        },
        {
          name: 'Hornitos',
          variants: [
            { label: 'Reposado', price: 6 },
            { label: 'Black Barrel', price: 7 },
          ],
        },
        { name: 'Herradura', variants: [{ label: 'Reposado', price: 9 }] },
        {
          name: 'Altos',
          variants: [
            { label: 'Silver', price: 6 },
            { label: 'Reposado', price: 7 },
            { label: 'Anejo', price: 8 },
          ],
        },
        {
          name: 'Don Julio',
          variants: [
            { label: 'Blanco', price: 9 },
            { label: 'Reposado', price: 11 },
            { label: 'Anejo', price: 12 },
          ],
        },
        { name: 'El Tequileno', variants: [{ label: 'Rosé', price: 10 }] },
        { name: 'Dobel', variants: [{ label: 'Cristalino', price: 7 }] },
        { name: 'Don Julio 1942', variants: [{ label: 'Anejo', price: 28 }] },
        {
          name: 'Patrón',
          variants: [
            { label: 'Silver', price: 11 },
            { label: 'Reposado', price: 12 },
            { label: 'Anejo', price: 13 },
          ],
        },
        {
          name: 'Casamigos',
          variants: [
            { label: 'Blanco', price: 10 },
            { label: 'Reposado', price: 11 },
            { label: 'Anejo', price: 12 },
          ],
        },
        {
          name: 'Clase Azul',
          variants: [
            { label: 'Blanco', price: 30 },
            { label: 'Reposado', price: 38 },
          ],
        },
      ],
    },
    {
      name: 'Mezcal',
      note: 'Pour consulter notre sélection complète, scannez le code QR',
      items: [
        { name: 'Del Maguey Vida', price: 8 },
        {
          name: 'Serpiente',
          variants: [
            { label: 'Emplumada', price: 8 },
            { label: 'Tobola', price: 11 },
          ],
        },
        { name: 'Casamigos', variants: [{ label: 'Espadin', price: 14 }] },
        { name: 'El Tinieblo', price: 8 },
        {
          name: 'Alden',
          variants: [
            { label: 'Espadin - Joven', price: 8 },
            { label: 'Espadin - Reposado', price: 9 },
            { label: 'Espadin - Pechuga', price: 17 },
            { label: 'Tepeztate - Joven', price: 17 },
          ],
        },
        {
          name: 'Alipus',
          variants: [
            { label: 'San Andres', price: 13 },
            { label: 'San Baltazar', price: 13 },
          ],
        },
      ],
    },
    {
      name: 'Vino',
      note: "Sélection d'importation privée en rotation",
      items: [
        { name: 'Vin blanc', price: 12 },
        { name: 'Vin rouge', price: 12 },
      ],
    },
    {
      name: 'Breuvages',
      items: [
        { name: 'Jarritos', description: 'Saveurs en rotation', price: 5 },
        { name: 'Coke mexicain', description: 'En bouteille', price: 5 },
        { name: 'Limonade maison', price: 6 },
        {
          name: 'Red Bull',
          description: 'Original, Sans sucre, Tropical, +',
          price: 6,
        },
      ],
    },
    {
      name: 'Cocktails du Deux22',
      items: [
        {
          name: 'Michelada',
          description: 'Bière, Tequila Altos, Clamato, Sauce piquante',
          price: 14,
        },
        {
          name: 'Bloody Caesar',
          description: 'Vodka Absolut, Sauce piquante, Clamato',
          price: 12,
          note: "Demande votre Bloody avec de l'Absolut Tabasco",
        },
        {
          name: 'Paloma',
          description: "Tequila Altos, Pamplemousse, Soda, Sirop d'agave, Lime",
          price: 13,
        },
        {
          name: 'Margarita',
          description: "Tequila Altos, Cointreau, Sirop d'agave, Lime",
          price: 12,
        },
        {
          name: 'Spicy Margarita',
          description: 'Tequila Altos, Cointreau, Sirop de piments, Lime',
          price: 13,
        },
        {
          name: 'Hombre Muerto',
          description:
            "Tequila Altos, Mezcal Alden, Apérol, Lime, Sirop d'orgeat",
          price: 13,
        },
        { name: 'Deer & Beer', description: 'Margarita, Sol', price: 17 },
        {
          name: 'Red Bull Ita',
          description: 'Margarita, Red Bull Original',
          price: 17,
        },
        {
          name: 'Mezcalita',
          description: 'Mezcal Alden, Cointreau, Sirop de jalapeños, Lime',
          price: 13,
        },
        {
          name: 'Mexican Mule',
          description: 'Mezcal Alden, Tequila Altos, Ginger Beer, Lime',
          price: 13,
        },
        {
          name: 'Mojito',
          description: 'Rhum Planteray, Menthe, Sucre, Lime',
          price: 13,
        },
        {
          name: 'Mezcalito',
          description: 'Mezcal Alden, Menthe, Sucre, Lime',
          price: 13,
        },
        {
          name: 'Pisco Sour',
          description: 'Pisco, Lime, Sirop simple, Angostura',
          price: 13,
        },
        {
          name: 'Caipirinha',
          description: 'Cachaça, Lime, Sirop simple',
          price: 13,
        },
        {
          name: 'Mai Tai',
          description: "Rhum Planteray, Sirop d'orgeat, Lime, Angostura",
          price: 13,
        },
        { name: 'Apérol Spritz', description: 'Apérol, Bulles', price: 13 },
        {
          name: 'Impress Spritz',
          description:
            'Gin Impress, Jus de lime, Liqueur de sureau, Menthe, Mousseux',
          price: 13,
        },
        {
          name: 'Negroni / Boulvardier / Rosita',
          description:
            'Gin Citadelle / Lot No.40 / Tequila Altos, Vermouth, Campari',
          price: 14,
        },
        {
          name: 'Old Fashioned',
          description: 'Lot No.40, Angostura, Sucre brun',
          price: 14,
        },
        {
          name: 'Mexican Iced Tea',
          description:
            'Mezcal Alden, Vodka Absolut, Cointreau, Rhum Planteray, Gin Citadelle',
          price: 13,
        },
        {
          name: 'Cocktail du mois',
          description: 'Informez-vous auprès de votre serveur.euse',
          price: null,
          priceNote: 'PM',
        },
      ],
    },
    {
      name: 'Sans alcool',
      items: [
        { name: 'Virgin Caesar', price: 8 },
        {
          name: 'Margarita',
          description: "Tequila sans alcool, Lime, Sirop d'agave",
          price: 11,
        },
        {
          name: 'Mojito',
          description: 'Rhum Jamaïcain NOA, Menthe, Sucre, Lime',
          price: 11,
        },
        {
          name: 'Bourbon Sour',
          description: 'Bourbon Free Spirit, Jus de lime, Vegan Foamer',
          price: 12,
        },
        {
          name: 'Spritz',
          description: 'Aperitif Italien NOA, Mousseux sans alcool',
          price: 12,
        },
        {
          name: 'Campari Seltz',
          description: 'Bitter Italien NOA, Soda',
          price: 9,
        },
        {
          name: 'Negroni',
          description: 'Beefeater 0.0, Vermouth rouge, Bitter Italien NOA',
          price: 11,
        },
        {
          name: 'Amaretto Sour',
          description: "Amaretto NOA, Jus de lime, Sirop d'orgeat",
          price: 11,
        },
        {
          name: 'Gin Pigeon',
          description: 'Beefeater 0.0, Jus de pamplemousse, Soda',
          price: 11,
        },
        {
          name: 'Michelada',
          description: 'Heineken Zéro, Clamato, Sauce piquante',
          price: 12,
        },
      ],
    },
  ],
}
