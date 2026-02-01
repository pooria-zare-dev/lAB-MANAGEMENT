function CodeToDoctorSingle(Data, Doctors) {
  const NewData = {
    ...Data,
    doctor: {
      name: Doctors.find((j) => j.code === Data.doctor).name,
      code: Data.doctor,
    },
  };
  return NewData;
}
module.exports = CodeToDoctorSingle;
