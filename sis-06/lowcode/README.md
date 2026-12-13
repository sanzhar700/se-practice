# Calc low-code implementation

Platform: LibreOffice Calc, local free desktop application. The calculation engine available on this machine was LibreOfficeDev 26.8.0.0.alpha0, an alpha build.

Files:
- event_seat_cases.xlsx: editable formula workbook.
- event_seat_cases.csv: inputs and formulas used to import the workbook into Calc.

Columns C–E contain capacity, confirmed attendees and requested seats. Formula columns F–I validate, choose status, calculate remaining seats and produce the message. Column J compares T1 and T7 for repeatability. T1–T8 contain fictional inputs only; no names or personal records are used. The workbook is read-only with respect to attendance: it never writes reservations.

The XLSX was opened and recalculated by the local LibreOffice Calc headless engine. The values were exported to CSV and compared with the expected cases in report.md. No built-in AI was used. No paid plan or external service was used.

Restrictions and limitations: CSV import does not preserve presentation styling, the available Calc build is alpha, and the native UI capture service was unavailable. evidence/lowcode-calc-render.png and evidence/lowcode-calc-page2.png are PNG renderings of Calc's PDF export, not desktop screenshots. A true UI screenshot should be captured before submission.
