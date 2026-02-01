function sortByDate(array, dateField = "date") {
  return array.sort((a, b) => {
    const dateA = jalaliToDays(a[dateField]);
    const dateB = jalaliToDays(b[dateField]);
    return dateA - dateB;
  });
}
module.exports = sortByDate;
