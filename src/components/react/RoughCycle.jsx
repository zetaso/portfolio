import { useEffect, useState } from 'react';
import Rough from './Rough';

// shows several drawings of the same size in the same place, one after another
export default function RoughCycle({ srcs, seconds = 3.5, ...props }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(
      () => setCurrent((i) => (i + 1) % srcs.length),
      seconds * 1000,
    );
    return () => clearInterval(intervalId);
  }, [srcs.length, seconds]);

  return <Rough src={srcs[current]} {...props} />;
}
