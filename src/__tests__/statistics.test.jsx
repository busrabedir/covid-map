// 1) mocklamak istediğimiz değişken import edilir
import { totalApi } from "../utils/api";
import { mockStatisticsData } from "../utils/constants";
import { render, screen, waitFor } from "@testing-library/react";
import Statistics from "../pages/home/Statistics";

// 2) api isteğini atan get fonksiyonunun yerine sahte bir test fonksiyonu koyalım
jest.mock("../utils/api", () => ({
  totalApi: { get: jest.fn() },
}));

test("bileşen render olduğunda api isteği atılır ekrana loader gelir", () => {
  // mock'ladığımız fonksiyon çağrıldığı zaman hangi değeri return edecek belirle
  totalApi.get.mockReturnValue(new Promise(() => {}));
  // bileşeni renderla
  render(<Statistics />);

  // api isteğini atan fonksiyon çalıştı mı?
  expect(totalApi.get).toHaveBeenCalledWith("/reports/total");

  // ekrana loader componenti geldi mi?
  screen.getByTestId("loader");
});

test("api'dan hata gelirse ekrana hata mesajı gelir mi", async () => {
  // mock fonksiyonu çağrıldığı zaman hata döndürsün
  totalApi.get.mockRejectedValue(new Error("Bağlantı zaman aşımına uğradı"));

  // bileşeni renderla
  render(<Statistics />);

  // ekranda hata mesajı var mı?
  await waitFor(() => screen.getByText("Üzgünüz bir hata oluştu"));
});

test("api'dan veri gelirse ekrana istatistikler gelir", async () => {
  // mock fonksiyonu çağrıldığı zaman istatistik verisi döndürsün
  totalApi.get.mockResolvedValue({ data: mockStatisticsData });

  // bileşeni renderla
  render(<Statistics />);

  // api isteğinin atılmasını bekle
  await waitFor(() => expect(totalApi.get).toHaveBeenCalled());

  // ekrana veriler geldi mi?
  screen.getByText("Toplam Vaka");
  screen.getByText("Toplam Vefat");
  screen.getByText("Aktif Vaka");
});
