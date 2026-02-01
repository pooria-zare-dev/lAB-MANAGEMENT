function CodeToHospitalSingle(Data, Hospitals) {
  const NewData = {
    ...Data,
    hospital: {
      name: Hospitals.find((j) => j.code === Data.hospital).name,
      code: Data.hospital,
    },
  };
  return NewData;
}
module.exports = CodeToHospitalSingle;
