const promoteEmployee = (employee, newTitle) => {
  console.log(employee);
  const promotedEmployee = {
    ...employee,
    title: newTitle,
  };
  return promotedEmployee;
};

console.log(
  promoteEmployee({ name: "Rafi", title: "Junior Dev" }, "Senior Dev"),
);
