// Tests unitarios de filterByThreshold y allocateSeats (reglas 6 y 7).
// Los casos están en la Tabla 5 del enunciado. Son funciones puras: no necesitan mocks.
const { filterByThreshold, allocateSeats } = require("../../src/utils/dhondt");

describe("D'Hondt", () => {
  test("Partido bajo el umbral", () => {
    //Arrange and Act
    const result = filterByThreshold({ chatgpt: 98, latxa: 2 }, 0, 3) ;
    //Assert
    expect(result).toEqual(["chatgpt"]);
  });
  test("Exactamente el 3%", () => {
    //Arrange and Act
    const result = filterByThreshold({ chatgpt: 97, latxa: 3 }, 0, 3) ;
    //Assert
    expect(result).toEqual(["chatgpt", "latxa"]);
  });
  test("Votos en blanco válidos", () => {
    //Arrange and Act
    const result = filterByThreshold({ chatgpt: 60, latxa: 2 }, 38, 3) ;
    //Assert
    expect(result).toEqual(["chatgpt"]);
  });
  test("Sin votos", () => {
    //Arrange and Act
    const result1 = filterByThreshold({}, 0, 3) ;
    //Assert
    expect(result1).toEqual([]);
    //Arrange and Act
    const result2 = allocateSeats({}, 0, 7, 3) ;
    //Assert
    expect(result2).toEqual({});
  });
  test("Empate de cociente", () => {
    //Arrange and Act
    const result = allocateSeats({ chatgpt: 100, latxa: 50 }, 0, 3, 3) ;
    //Assert
    expect(result).toEqual({chatgpt: 2, latxa: 1});
  });
  test("Empate de votos", () => {
    //Arrange and Act
    const result = allocateSeats({ gemini: 10, claude: 10 }, 0, 1, 3) ;
    //Assert
    expect(result).toEqual({gemini: 0, claude: 1});
  });
  test("Reparto de 7 escaños", () => {
    //Arrange and Act
    const result = allocateSeats({ chatgpt: 40, claude: 25, deepseek: 20, gemini: 10, latxa: 5 }, 0, 7, 3) ;
    //Assert
    expect(result).toEqual({chatgpt: 4, claude: 2, deepseek: 1, gemini: 0, latxa: 0});
  });
});
