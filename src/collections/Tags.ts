import type { CollectionConfig, FieldHook } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

// Deixa o nome num formato padrão antes de salvar, para o unique pegar duplicatas
// que parecem iguais ("Giratória", "giratória " e "mesa  lateral" com dois espaços).
const normalizeName: FieldHook = ({ value }) =>
  typeof value === 'string'
    ? value.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase()
    : value

export const Tags: CollectionConfig = {
  slug: 'tags',
  labels: {
    singular: 'Etiqueta',
    plural: 'Etiquetas',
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
      hooks: {
        beforeValidate: [normalizeName],
      },
    },
  ],
}
