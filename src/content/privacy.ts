import { ADDRESS, EMAIL } from '#/content/location'

/*
 * The /confidentialite page (privacy policy), required by Québec's Law 25.
 *
 * TO CONFIRM WITH THE OWNERS before launch:
 * - who is the person in charge of personal information (PRIVACY_OFFICER)
 *   and the email to reach them
 * - the date below, each time the text changes
 * Have the final text read by someone who knows the law: this is a starting
 * point, not legal advice.
 *
 * In the paragraphs, a link is written { text, href }.
 */

/** Shown as "Dernière mise à jour". Change it whenever the text changes. */
export const PRIVACY_UPDATED = '2026-12-16'

/** Law 25: the title and contact of the person in charge of personal
 * information must be published on the website. */
export const PRIVACY_OFFICER = {
  title: 'Responsable de la protection des renseignements personnels',
  email: EMAIL ?? 'boutique@deux22.com',
  address: `${ADDRESS.street}, ${ADDRESS.city} ${ADDRESS.postal}`,
}

export type Inline = string | { text: string; href: string }

export type PrivacySection = {
  title: string
  paragraphs?: Array<Array<Inline>>
  /** Bulleted list: a bold label, then the text */
  items?: Array<{ label: string; text: Array<Inline> }>
}

export const PRIVACY_INTRO =
  'Au Deux22, on respecte votre vie privée. Cette politique explique quels renseignements ce site recueille, pourquoi, avec qui ils sont partagés et quels sont vos droits, conformément à la Loi sur la protection des renseignements personnels dans le secteur privé du Québec.'

export const PRIVACY_SECTIONS: Array<PrivacySection> = [
  {
    title: 'Ce que le site recueille',
    paragraphs: [
      [
        'Le site ne contient aucun formulaire, aucun compte client et aucun outil de mesure d’audience ou de publicité. On ne vous demande donc aucun renseignement personnel en le visitant.',
      ],
      [
        'Comme pour tout site web, notre hébergeur enregistre automatiquement des données techniques (adresse IP, type de navigateur, pages consultées, date et heure de la visite). Elles servent uniquement à faire fonctionner le site et à le protéger, et sont conservées pour une durée limitée.',
      ],
    ],
  },
  {
    title: 'Témoins (cookies)',
    paragraphs: [
      [
        'Le site n’utilise aucun témoin. Pour vous ramener au bon endroit quand vous revenez en arrière, votre navigateur garde en mémoire votre position dans la page le temps de la visite (stockage de session). Cette information reste sur votre appareil, s’efface quand vous fermez l’onglet et ne sert pas à vous identifier.',
      ],
    ],
  },
  {
    title: 'Services externes',
    paragraphs: [
      [
        'Certaines fonctions du site font appel à d’autres entreprises. Elles peuvent recevoir votre adresse IP et traiter des renseignements à l’extérieur du Québec, notamment aux États-Unis, selon leurs propres politiques :',
      ],
    ],
    items: [
      {
        label: 'Vercel',
        text: [
          'héberge le site. ',
          {
            text: 'Politique de Vercel',
            href: 'https://vercel.com/legal/privacy-policy',
          },
        ],
      },
      {
        label: 'OpenStreetMap',
        text: [
          'fournit les images de la carte. ',
          {
            text: 'Politique d’OpenStreetMap',
            href: 'https://osmfoundation.org/wiki/Privacy_Policy',
          },
        ],
      },
      {
        label: 'Libro',
        text: [
          'gère les réservations. Les renseignements que vous y donnez (nom, téléphone, courriel) sont traités par Libro selon sa politique de confidentialité.',
        ],
      },
      {
        label: 'Google Maps',
        text: [
          's’ouvre quand vous demandez l’itinéraire. ',
          {
            text: 'Politique de Google',
            href: 'https://policies.google.com/privacy',
          },
        ],
      },
      {
        label: 'Instagram et Facebook',
        text: [
          's’ouvrent quand vous cliquez sur nos liens. ',
          {
            text: 'Politique de Meta',
            href: 'https://www.facebook.com/privacy/policy',
          },
        ],
      },
    ],
  },
  {
    title: 'Vos droits',
    paragraphs: [
      [
        'Vous pouvez demander à consulter les renseignements personnels qu’on détient à votre sujet, à les faire corriger ou à retirer votre consentement. Écrivez à la personne responsable (ci-dessous) : on vous répond dans un délai de 30 jours.',
      ],
      [
        'Si vous n’êtes pas satisfait de notre réponse, vous pouvez porter plainte auprès de la ',
        {
          text: 'Commission d’accès à l’information du Québec',
          href: 'https://www.cai.gouv.qc.ca',
        },
        '.',
      ],
    ],
  },
  {
    title: 'Changements',
    paragraphs: [
      [
        'Si le site change (un formulaire, une infolettre, des statistiques de visite), cette politique sera mise à jour. La date en haut de la page indique la dernière version.',
      ],
    ],
  },
]
