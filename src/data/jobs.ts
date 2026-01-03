import BusIcon from "../assets/job_svg/bus.svg";
import GarbageIcon from "../assets/job_svg/garbage.svg";
import TowIcon from "../assets/job_svg/tow.svg";
import TaxiIcon from "../assets/job_svg/taxi.svg";
import TractorIcon from "../assets/job_svg/tractor.svg";
import MailBoxIcon from "../assets/job_svg/mailbox.svg";
import BuildIcon from "../assets/job_svg/build.svg";
import DeliveryIcon from "../assets/job_svg/delivery.svg";
import PickIcon from "../assets/job_svg/pick.svg";
import AxeIcon from "../assets/job_svg/axe.svg";
import BurgerIcon from "../assets/job_svg/burger.svg";
import TruckIcon from "../assets/job_svg/truck.svg";
import DropIcon from "../assets/job_svg/drop.svg";
import ElectricIcon from "../assets/job_svg/electric.svg";
import FarmIcon from "../assets/job_svg/farm.svg";
import PlaneIcon from "../assets/job_svg/plane.svg";
import TramIcon from "../assets/job_svg/tram.svg";
import TrainIcon from "../assets/job_svg/train.svg";
import PearlIcon from "../assets/job_svg/pearl.svg";

export interface Job {
  title: string;
  description: string;
  icon: string;
  hours: string;
}

export const jobs: Job[] = [
  {
    title: "Sofer Autobuz",
    description: "In curand",
    icon: BusIcon,
    hours: "de la 0 ore",
  },
  {
    title: "Gunoier",
    description: "In curand",
    icon: GarbageIcon,
    hours: "de la 0 ore",
  },
  {
    title: "Mecanic",
    description: "In curand",
    icon: TowIcon,
    hours: "de la 0 ore",
  },
  {
    title: "Taximetrist",
    description: "In curand",
    icon: TaxiIcon,
    hours: "de la 0 ore",
  },
  {
    title: "Fermier",
    description: "In curand",
    icon: TractorIcon,
    hours: "de la 0 ore",
  },
  {
    title: "Sofer la posta",
    description: "In curand",
    icon: MailBoxIcon,
    hours: "de la 0 ore",
  },
  {
    title: "Constructor",
    description: "In curand",
    icon: BuildIcon,
    hours: "de la 5 ore",
  },
  {
    title: "Electrician",
    description: "In curand",
    icon: ElectricIcon,
    hours: "de la 10 ore",
  },
  {
    title: "Curier",
    description: "In curand",
    icon: DeliveryIcon,
    hours: "de la 15 ore",
  },
  {
    title: "Sofer autobuz avansat",
    description: "In curand",
    icon: BusIcon,
    hours: "de la 25 ore",
  },
  {
    title: "Angajat Fast-Food",
    description: "In curand",
    icon: BurgerIcon,
    hours: "de la 50 ore",
  },
  {
    title: "Taietor de lemne",
    description: "In curand",
    icon: AxeIcon,
    hours: "de la 50 ore",
  },
  {
    title: "Sofer de camion",
    description: "In curand",
    icon: TruckIcon,
    hours: "de la 100 ore",
  },
  {
    title: "Miner",
    description: "In curand",
    icon: PickIcon,
    hours: "de la 150 ore",
  },
  {
    title: "Fermier avansat",
    description: "In curand",
    icon: FarmIcon,
    hours: "de la 200 ore",
  },
  {
    title: "Petrolist",
    description: "In curand",
    icon: DropIcon,
    hours: "de la 250 ore",
  },
  {
    title: "Pilot avion",
    description: "In curand",
    icon: PlaneIcon,
    hours: "de la 350 ore",
  },
  {
    title: "Miner avansat",
    description: "In curand",
    icon: PickIcon,
    hours: "de la 500 ore",
  },
  {
    title: "Petrolist avansat",
    description: "In curand",
    icon: DropIcon,
    hours: "de la 500 ore",
  },
  {
    title: "Pilot ferma",
    description: "In curand",
    icon: PlaneIcon,
    hours: "de la 650 ore",
  },
  {
    title: "Vatman",
    description: "In curand",
    icon: TramIcon,
    hours: "de la 750 ore",
  },
  {
    title: "Mecanic locomotiva",
    description: "In curand",
    icon: TrainIcon,
    hours: "de la 1000 ore",
  },
  {
    title: "Cautator de perle",
    description: "In curand",
    icon: PearlIcon,
    hours: "de la 1000 ore",
  },
];
