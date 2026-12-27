import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { slugFromName } from '../fields/slugFromName'

export const Brands: CollectionConfig = {
  slug: 'brands',
  labels: {
    singular: 'Marca',
    plural: 'Marcas',
  },
  admin: {
    useAsTitle: 'name',
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nome',
      required: true,
      unique: true,
    },
    slugFromName(),
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'Logo',
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Em destaque',
      defaultValue: false,
    },
  ],
}
