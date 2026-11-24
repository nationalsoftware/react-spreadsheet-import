import type { Fields } from "../../../types"
import type { Columns } from "../MatchColumnsStep"

export type FieldMatchCounts = {
  requiredMatched: number
  requiredTotal: number
  optionalMatched: number
  optionalTotal: number
}

export const getFieldMatchCounts = <T extends string>(fields: Fields<T>, columns: Columns<T>): FieldMatchCounts => {
  const matchedKeys = new Set<string>(columns.flatMap((column) => ("value" in column ? [column.value] : [])))
  const counts: FieldMatchCounts = { requiredMatched: 0, requiredTotal: 0, optionalMatched: 0, optionalTotal: 0 }

  for (const field of fields) {
    const isMatched = matchedKeys.has(field.key)
    if (field.validations?.some((validation) => validation.rule === "required")) {
      counts.requiredTotal++
      if (isMatched) counts.requiredMatched++
    } else {
      counts.optionalTotal++
      if (isMatched) counts.optionalMatched++
    }
  }

  return counts
}
