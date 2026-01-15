import { useEffect, useState } from "react";
import { ITransportations } from "../Interfaces/Transportation/ITransportation";
import { getTransportations } from "../services/transportationService";
import { useCartStore } from "../store/cartStore";

const TransportationList = () => {
  const [list, setList] = useState<ITransportations[]>([]);
  const addToCart = useCartStore((s) => s.addToCart);

  useEffect(() => {
    getTransportations().then(setList);
  }, []);

  return (
    <div>
      <h2>Доступні поїздки</h2>

      {list.map((t) => (
        <div key={t.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <p><b>{t.fromCityName}</b>, {t.fromCountryName} → <b>{t.toCityName}</b>, {t.toCountryName}</p>
          <p>Виїзд: {t.departureTime}</p>
          <p>Прибуття: {t.arrivalTime}</p>
          <p>Вільні місця: {t.seatsAvailable} / {t.seatsTotal}</p>
          <p>Статус: {t.statusName}</p>
          <p>Ціна: {t.price} грн</p>

          <button
            disabled={t.seatsAvailable === 0}
            onClick={() => addToCart(t)}
          >
            Додати у кошик
          </button>
        </div>
      ))}
    </div>
  );
};

export default TransportationList;
