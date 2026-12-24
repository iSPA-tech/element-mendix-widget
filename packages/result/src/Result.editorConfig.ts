import { hide, problems, type Group, type Problem } from 'widget-shared/editor'
import type { ResultPreviewProps } from '../typings/ResultProps'

export function getProperties(values: ResultPreviewProps, properties: Group[]): Group[] {
  return hide<ResultPreviewProps>(properties, {
    status: values.statusChoice !== 'expression',
  })
}

export function check(values: ResultPreviewProps): Problem[] {
  return problems([
    [values.statusChoice === 'expression' && !values.status, 'status', 'Enter the expression for the status.'],
  ])
}
