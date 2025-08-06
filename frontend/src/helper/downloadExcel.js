import * as ExcelJS from 'exceljs';
import toast from 'react-hot-toast';
// Define a type for your data array
function removeSpecialCharactersAndJoin(str) {
  // Replace special characters with an empty string
  const sanitizedString = str.replace(/[^\w\s]/gi, '');

  // Replace spaces with hyphens
  const joinedString = sanitizedString.replace(/\s+/g, '-');

  return joinedString;
}

function downloadExcel(data, filename, title = '', subtitle = '', period = '') {
  // Check if data is undefined or empty
  if (!data || data.length === 0) {
    console.error('Data is undefined or empty.');
    // You can replace the toast.error line with your preferred error handling method
    toast.error('Data is undefined or empty.');
    return;
  }
  const subtitleEndColumn = Object.keys(data[0])?.length || 2;
  const subtitleEndColumnLetter = String.fromCharCode(65 + subtitleEndColumn);

  // Create a new workbook
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(
    removeSpecialCharactersAndJoin(subtitle),
  );

  // Set the title in the first cell with bigger font size and merge cells
  const titleCell = worksheet.getCell('A1');
  titleCell.value = title;
  titleCell.font = { bold: true, size: 18 };
  titleCell.alignment = { vertical: 'middle', horizontal: 'center' };
  worksheet.mergeCells(`A1:${subtitleEndColumnLetter}1`);

  // Add the subtitle and format the cell
  const subtitleCell = worksheet.getCell('A2');
  subtitleCell.value = subtitle;
  subtitleCell.font = { bold: true, size: 16, color: { argb: '0000FF' } };
  subtitleCell.alignment = { vertical: 'middle', horizontal: 'center' };

  worksheet.mergeCells(`A2:${subtitleEndColumnLetter}2`);

  // Add the period and format the cell
  const periodCell = worksheet.getCell('A3');
  periodCell.value = period;
  periodCell.font = { bold: true, size: 16 };
  periodCell.alignment = { vertical: 'middle', horizontal: 'center' };
  worksheet.mergeCells(`A3:${subtitleEndColumnLetter}3`);

  // Add the data
  // Add the headers
  const headers = Object.keys(data[0]);
  worksheet.getRow(5).values = headers;
  worksheet.getRow(5).font = { bold: true };
  worksheet.getRow(5).fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'C5E0B3' },
  }; // Set red background color
  worksheet.getRow(5).alignment = { vertical: 'middle', horizontal: 'center' };
  // Add the data rows
  for (let i = 0; i < data.length; i++) {
    const rowData = Object.values(data[i]);
    const row = worksheet.addRow(rowData, `A${i + 5}`);

    // Autofit row height based on content
    row.height = 30;
    row.alignment = { vertical: 'middle', horizontal: 'center' };
  }
  // Adjust column widths based on content
  worksheet.columns.forEach((column) => {
    column.width = 20;
  });

  // Increase the height of  row
  worksheet.getRow(1).height = 40;
  worksheet.getRow(2).height = 30;
  worksheet.getRow(3).height = 30;
  worksheet.getRow(5).height = 25;

  // Convert the workbook to a binary buffer
  workbook.xlsx
    .writeBuffer()
    .then((buffer) => {
      // Create a Blob object and download link
      const blob = new Blob([buffer], { type: 'application/octet-stream' });
      const downloadLink = document.createElement('a');
      const url = URL.createObjectURL(blob);
      downloadLink.href = url;
      downloadLink.download = `${filename}.xlsx`;

      // Append the link to the body
      document.body.appendChild(downloadLink);
      downloadLink.click();

      // Remove the link from the body
      document.body.removeChild(downloadLink);

      // Revoke the object URL to free up memory
      URL.revokeObjectURL(url);
    })
    .catch((error) => {
      console.error('Error writing buffer to file:', error);
      // You can replace the toast.error line with your preferred error handling method
      toast.error('Error writing buffer to file');
    });
}

// Utility function to convert a string to an ArrayBuffer
function s2ab(s) {
  const buf = new ArrayBuffer(s.length);
  const view = new Uint8Array(buf);
  for (let i = 0; i < s.length; i++) {
    view[i] = s.charCodeAt(i) & 0xff;
  }
  return buf;
}

export default downloadExcel;
