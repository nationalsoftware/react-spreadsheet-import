import { useCallback, useState } from "react"
import { Heading, Text } from "@chakra-ui/react"
import { SelectHeaderTable } from "./components/SelectHeaderTable"
import { ContinueButton } from "../../components/ContinueButton"
import { ModalBody } from "../../components/ModalParts"
import { useRsi } from "../../hooks/useRsi"
import { useRsiStyles } from "../../hooks/useRsiStyles"
import type { RawData } from "../../types"

type SelectHeaderProps = {
  data: RawData[]
  onContinue: (headerValues: RawData, data: RawData[]) => Promise<void>
  onBack?: () => void
}

export const SelectHeaderStep = ({ data, onContinue, onBack }: SelectHeaderProps) => {
  const styles = useRsiStyles("SelectHeaderStep")
  const { translations } = useRsi()
  const [selectedRows, setSelectedRows] = useState<ReadonlySet<number>>(new Set([0]))
  const [isLoading, setIsLoading] = useState(false)

  const [selectedRowIndex] = selectedRows
  // undefined when nothing resolves to a row, e.g. data is empty but the default selection is still row 0
  const headerRow: RawData | undefined = data[selectedRowIndex]

  const handleContinue = useCallback(async () => {
    // MatchColumnsStep builds its columns from the header row, so never continue without one
    if (headerRow === undefined) return
    // We consider data above header to be redundant
    const trimmedData = data.slice(selectedRowIndex + 1)
    setIsLoading(true)
    await onContinue(headerRow, trimmedData)
    setIsLoading(false)
  }, [onContinue, data, headerRow, selectedRowIndex])

  return (
    <>
      <ModalBody pb={0}>
        <Heading css={styles.heading}>{translations.selectHeaderStep.title}</Heading>
        <Text css={styles.instructions}>{translations.selectHeaderStep.instructions}</Text>
        <SelectHeaderTable data={data} selectedRows={selectedRows} setSelectedRows={setSelectedRows} />
      </ModalBody>
      <ContinueButton
        onContinue={handleContinue}
        onBack={onBack}
        title={translations.selectHeaderStep.nextButtonTitle}
        backTitle={translations.selectHeaderStep.backButtonTitle}
        isLoading={isLoading}
        disabled={headerRow === undefined}
      />
    </>
  )
}
