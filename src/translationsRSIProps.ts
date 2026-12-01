import type { DeepPartial } from "ts-essentials"

export const translations = {
  uploadStep: {
    title: "Upload file",
    instructions: "You will have a chance to rename or remove columns in next steps",
    manifestTitle: "Data that we expect:",
    maxRecordsExceeded: (maxRecords: number, count: number) =>
      `Too many records: the file has ${count}, but only ${maxRecords} are allowed.`,
    emptyFile: "The selected file or sheet has no data.",
    dropzone: {
      title: "Upload .xlsx, .xls or .csv file",
      errorToastDescription: "upload rejected",
      activeDropzoneTitle: "Drop file here...",
      buttonTitle: "Select file",
      loadingTitle: "Processing...",
    },
    selectSheet: {
      title: "Select the sheet to use",
      instructions: "The excel file you chose has more than one sheet - please select the one that contains your data.",
      nextButtonTitle: "Next",
      backButtonTitle: "Back",
    },
  },
  selectHeaderStep: {
    title: "Select header row",
    instructions: "Review your data and confirm it looks correct. If needed, select the correct header row.",
    nextButtonTitle: "Next",
    backButtonTitle: "Back",
  },
  matchColumnsStep: {
    title: "Match Columns",
    instructions: "Match the columns from your spreadsheet to the fields we expect.",
    nextButtonTitle: "Next",
    backButtonTitle: "Back",
    userTableTitle: "Your data",
    userTableSampleTitle: "Sample",
    templateTitle: "Matched field",
    selectPlaceholder: "Select column...",
    unmatched: "Unmatched",
    unmatchedGroupLabel: "Unmatched",
    matchedGroupLabel: "Matched",
    duplicateColumnWarningTitle: "Another column unselected",
    duplicateColumnWarningDescription: "Columns cannot duplicate",
    missingHeaderRow: "No header row was found, so columns can't be matched. Please upload the file again.",
    unmatchedRequiredFields: {
      listTitle: "Required fields not matched:",
    },
    requiredFieldsMatched: (matched: number, total: number) => `${matched}/${total} required fields matched`,
    optionalFieldsMatched: (matched: number, total: number) => `${matched}/${total} optional fields matched`,
  },
  validationStep: {
    title: "Validate data",
    instructions: "Review and correct any errors in your data before submitting.",
    nextButtonTitle: "Confirm",
    backButtonTitle: "Back",
    noRowsMessage: "No data found",
    noRowsMessageWhenFilteredByErrors: "No data containing errors",
    noRowsMessageWhenFilteredByWarnings: "No data containing warnings",
    discardButtonTitle: "Discard selected rows",
    exportButtonTitle: "Export data",
    exportCsvButtonTitle: "Export as CSV",
    exportCsvButtonDescription: "Most compatible. Opens in any spreadsheet app.",
    exportXlsxButtonTitle: "Export as XLSX",
    exportXlsxButtonDescription: "Includes highlighted cells for rows with errors or warnings.",
    allRowsCountTitle: "All",
    errorRowsCountTitle: "Error",
    warningRowsCountTitle: "Warning",
  },
  alerts: {
    confirmClose: {
      headerTitle: "Exit import flow",
      bodyText: "Are you sure? Your current information will not be saved.",
      cancelButtonTitle: "Cancel",
      exitButtonTitle: "Exit flow",
    },
    submitIncomplete: {
      headerTitle: "Errors detected",
      bodyText: "There are still some rows that contain errors. Rows with errors will be ignored when submitting.",
      bodyTextSubmitForbidden: "There are still some rows containing errors.",
      cancelButtonTitle: "Cancel",
      finishButtonTitle: "Submit",
    },
    submitError: {
      title: "Error",
      defaultMessage: "An error occurred while submitting data",
    },
    unmatchedRequiredFields: {
      headerTitle: "Not all columns matched",
      bodyText: "There are required columns that are not matched. Do you want to continue?",
      listTitle: "Columns not matched:",
      cancelButtonTitle: "Cancel",
      continueButtonTitle: "Continue",
    },
    toast: {
      error: "Error",
    },
  },
}

export type TranslationsRSIProps = DeepPartial<typeof translations>
export type Translations = typeof translations
