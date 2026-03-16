import clsx from "clsx"

type Props = {
    src: string;
    className?: string;
}

const Weathericon = ({src, className}: Props) => {
  return (
    <img
            className={clsx("size-8", className)}
            src={`https://openweathermap.org/img/wn/${src}.png`}
            alt="Weather Icon"
          />
  )
}

export default Weathericon