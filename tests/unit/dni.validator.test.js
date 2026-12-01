// Tests unitarios de isValidDni (regla 1).
// Los casos están en la Tabla 4 del enunciado. Es una función pura: misma entrada, mismo resultado. No necesita mocks.
const isValidDni = require("../../src/utils/dni.validator");

describe("isValidDni", () => {
  test("DNI válido, letra mayúscula", () => {
      //Arrange
      const DNI1 = "12345678Z";
      //Act
      const result1 = isValidDni(DNI1);
      //Assert
      expect(result1).toBe(true);
      //Arrange
      const DNI2 = "87654321X";
      //Act
      const result2 = isValidDni(DNI2);
      //Assert
      expect(result2).toBe(true);
      //Arrange
      const DNI3 = "00000000T";
      //Act
      const result3 = isValidDni(DNI3);
      //Assert
      expect(result3).toBe(true);
  });
  test("Letra minúscula", () => {
    //Arrange
    const DNI = "12345678z";
    //Act
    const result = isValidDni(DNI);
    //Assert
    expect(result).toBe(true);
  });
  test("Letra de control incorrecta", () => {
    //Arrange
    const DNI = "12345678A";
    //Act
    const result = isValidDni(DNI);
    //Assert
    expect(result).toBe(false);
  });
    test("Longitud incorrecta", () => {
    //Arrange
    const DNI1 = "1234567Z";
    //Act
    const result1 = isValidDni(DNI1);
    //Assert
    expect(result1).toBe(false);
    //Arrange
    const DNI2 = "123456789Z";
    //Act
    const result2 = isValidDni(DNI2);
    //Assert
    expect(result2).toBe(false);
  });
  test("No es una cadena de texto", () => {
    //Arrange
    const DNI1 = "12345678";
    //Act
    const result1 = isValidDni(DNI1);
    //Assert
    expect(result1).toBe(false);
    //Arrange
    const DNI2 = null;
    //Act
    const result2 = isValidDni(DNI2);
    //Assert
    expect(result2).toBe(false);
    //Arrange
    const DNI3 = undefined;
    //Act
    const result3 = isValidDni(DNI3);
    //Assert
    expect(result3).toBe(false);
  });
});
