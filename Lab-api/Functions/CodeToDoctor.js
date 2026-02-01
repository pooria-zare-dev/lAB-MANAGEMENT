function CodeToDoctor(Data, Doctors) {
  return Data.map((i) => {
    const foundDoctor = Doctors.find((j) => j.code === i.doctor);
    return {
      ...i._doc, // کپی تمام فیلدهای موجود در i
      doctor: { name: foundDoctor.name, code: i._doc.doctor },
    };
  });
}
module.exports = CodeToDoctor;
