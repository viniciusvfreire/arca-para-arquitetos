import type { FieldHook } from 'payload'
import { slugField } from 'payload'

import { slugify } from '../utilities/slugify'

// Passa pelo slugify qualquer slug que chegue, inclusive o digitado à mão
// numa edição (o slugField só aplica o slugify na criação).
const normalizeSlug: FieldHook = ({ value }) =>
  typeof value === 'string' ? slugify({ valueToSlugify: value }) : value

// Campo de slug padrão do projeto: gerado a partir do campo "name", sem acentos.
export const slugFromName = () =>
  slugField({
    useAsSlug: 'name',
    slugify,
    overrides: (row) => ({
      ...row,
      fields: row.fields.map((field) =>
        field.type === 'text' && field.name === 'slug'
          ? {
              ...field,
              hooks: {
                ...field.hooks,
                beforeValidate: [...(field.hooks?.beforeValidate ?? []), normalizeSlug],
              },
            }
          : field,
      ),
    }),
  })
