function CodeToHospital(Data, Hospitals) {
  return Data.map((i) => {
    const foundHospital = Hospitals.find((j) => j.code === i.hospital);
    return {
      ...i, // کپی تمام فیلدهای موجود در i
      hospital: { name: foundHospital.name, code: i.hospital }, // جایگزینی نام بیمارستان
    };
  });
}
module.exports = CodeToHospital;
