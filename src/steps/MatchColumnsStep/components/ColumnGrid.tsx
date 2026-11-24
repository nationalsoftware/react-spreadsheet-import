import type React from "react"
import type { Fields } from "../../../types"
import { Box, Flex, Heading, Text } from "@chakra-ui/react"
import { CgCheckO, CgDanger, CgInfo } from "react-icons/cg"
import { ContinueButton } from "../../../components/ContinueButton"
import { ModalBody } from "../../../components/ModalParts"
import { useRsi } from "../../../hooks/useRsi"
import { useRsiStyles } from "../../../hooks/useRsiStyles"
import type { FieldMatchCounts } from "../utils/getFieldMatchCounts"

type ColumnGridProps<T extends string> = {
  fields: Fields<T>
  unmatchedRequiredFields: string[]
  matchCounts: FieldMatchCounts
  fieldRow: (field: Fields<T>[number]) => React.ReactNode
  onContinue: () => void
  onBack?: () => void
  isLoading: boolean
}

type StatusLineProps = {
  color: string
  icon: React.ReactNode
  children: React.ReactNode
}

const StatusLine = ({ color, icon, children }: StatusLineProps) => (
  <Flex gap={2} alignItems="center">
    <Text color={color}>{icon}</Text>
    <Box>{children}</Box>
  </Flex>
)

export const ColumnGrid = <T extends string>({
  fields,
  unmatchedRequiredFields,
  matchCounts,
  fieldRow,
  onContinue,
  onBack,
  isLoading,
}: ColumnGridProps<T>) => {
  const { translations } = useRsi<T>()
  const styles = useRsiStyles("MatchColumnsStep")
  const { requiredMatched, requiredTotal, optionalMatched, optionalTotal } = matchCounts

  return (
    <>
      <ModalBody flexDir="column" p={8} overflow="auto">
        <Heading css={styles.heading}>{translations.matchColumnsStep.title}</Heading>
        <Text css={styles.instructions}>{translations.matchColumnsStep.instructions}</Text>
        <Flex direction="column" gap={1}>
          {requiredTotal > 0 &&
            (unmatchedRequiredFields.length > 0 ? (
              <StatusLine color="orange.fg" icon={<CgInfo size="24px" />}>
                <Text display="inline">{translations.matchColumnsStep.unmatchedRequiredFields.listTitle}</Text>
                <Text display="inline" fontWeight="bold">
                  {" "}
                  {unmatchedRequiredFields.join(", ")}
                </Text>
              </StatusLine>
            ) : (
              <StatusLine color="green.fg" icon={<CgCheckO size="24px" />}>
                {translations.matchColumnsStep.requiredFieldsMatched(requiredMatched, requiredTotal)}
              </StatusLine>
            ))}
          {optionalTotal > 0 && (
            <StatusLine
              color={optionalMatched === optionalTotal ? "green.fg" : "orange.fg"}
              icon={optionalMatched === optionalTotal ? <CgCheckO size="24px" /> : <CgDanger size="24px" />}
            >
              {translations.matchColumnsStep.optionalFieldsMatched(optionalMatched, optionalTotal)}
            </StatusLine>
          )}
        </Flex>
        <Flex mt={4} gap={8} alignItems="center" pb={2}>
          <Flex flex={1} alignItems="center" overflow="hidden" gap={1}>
            <Text css={styles.title} lineClamp={1}>
              {translations.matchColumnsStep.templateTitle}
            </Text>
          </Flex>
          <Box flex={1}>
            <Text css={styles.title}>{translations.matchColumnsStep.userTableTitle}</Text>
          </Box>
          <Box flex={1}>
            <Text css={styles.title}>{translations.matchColumnsStep.userTableSampleTitle}</Text>
          </Box>
        </Flex>
        {fields.map((field) => (
          <Box key={field.key}>{fieldRow(field)}</Box>
        ))}
      </ModalBody>
      <ContinueButton
        isLoading={isLoading}
        onContinue={onContinue}
        onBack={onBack}
        title={translations.matchColumnsStep.nextButtonTitle}
        backTitle={translations.matchColumnsStep.backButtonTitle}
      />
    </>
  )
}
