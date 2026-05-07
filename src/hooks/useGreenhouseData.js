import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "../firebase";

function useGreenhouseData() {
  const [data, setData] = useState([]);
  const [current, setCurrent] = useState(null);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const logsRef = ref(database, "greenhouse/logs");
    const currentRef = ref(database, "greenhouse/current");
    const alertsRef = ref(database, "greenhouse/alerts");

    const unsubscribeLogs = onValue(logsRef, (snapshot) => {
      const value = snapshot.val();

      console.log("Firebase logs value:", value);

      if (value) {
        const logsArray = Object.entries(value).map(([id, row]) => ({
          id,
          ...row,
        }));

        setData(logsArray);
      } else {
        setData([]);
      }
    });

    const unsubscribeCurrent = onValue(currentRef, (snapshot) => {
      const value = snapshot.val();

      console.log("Firebase current value:", value);

      if (value) {
        setCurrent(value);
      } else {
        setCurrent(null);
      }
    });

    const unsubscribeAlerts = onValue(alertsRef, (snapshot) => {
      const value = snapshot.val();

      console.log("Firebase alerts value:", value);

      if (value) {
        const alertsArray = Object.entries(value).map(([id, row]) => ({
          id,
          ...row,
        }));

        setAlerts(alertsArray);
      } else {
        setAlerts([]);
      }
    });

    return () => {
      unsubscribeLogs();
      unsubscribeCurrent();
      unsubscribeAlerts();
    };
  }, []);

  return { data, current, alerts };
}

export default useGreenhouseData;