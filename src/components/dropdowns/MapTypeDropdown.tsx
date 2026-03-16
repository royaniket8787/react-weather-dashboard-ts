import { type Dispatch, type SetStateAction } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

type Props = {
  mapType: string
  setMapType: Dispatch<SetStateAction<string>>
};

const MapTypeDropdown = ({mapType: mapType, setMapType: setMapType}: Props) => {
  return (
    <Select value={mapType} onValueChange={(value) => setMapType(value)}>
      <SelectTrigger className="w-full xs:w-45">
        <SelectValue placeholder="Cities" />
      </SelectTrigger>
      <SelectContent className="z-1001">
        <SelectGroup>
          {types.map((city) => (
            <SelectItem key={city} value={city} className="capitalize">
              {city.split('_')[0]}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

const types = [
  "clouds_new",
  "precipitation_new",
  "pressure_new",
  "wind_new",
  "temp_new",
];

export default MapTypeDropdown;
