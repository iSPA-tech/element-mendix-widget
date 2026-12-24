import { hide, problems, type Group, type Problem } from 'widget-shared/editor'
import type { StepsPreviewProps } from '../typings/StepsProps'

export function getProperties(values: StepsPreviewProps, properties: Group[]): Group[] {
  return hide<StepsPreviewProps>(properties, {
    stepStatus: values.stepStatusChoice !== 'expression',
  })
}

export function check(values: StepsPreviewProps): Problem[] {
  return problems([
    [values.stepStatusChoice === 'expression' && !values.stepStatus, 'stepStatus', 'Enter the expression for the status.'],
  ])
}
