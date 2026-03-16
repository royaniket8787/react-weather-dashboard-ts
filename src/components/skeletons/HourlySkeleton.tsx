import Card from "../cards/Card"
import { Skeleton } from "../ui/skeleton"

type Props = {}

const HourlySkeleton = ({}: Props) => {
  return (
    <Card
      title="Hourly Forecast (48 Hours)"
      childrenClassName="flex gap-6 overflow-x-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {Array.from({ length: 48 }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col gap-2 items-center p-2 2xl:justify-between"
        >
          <Skeleton className="w-15 h-6 2xl:scale-110" />
          <Skeleton className="size-6 2xl:size-10 rounded-full" />
          <Skeleton className="w-8 h-6 2xl:scale-110" />
        </div>
      ))}
    </Card>
  )
}

export default HourlySkeleton