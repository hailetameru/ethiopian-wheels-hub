import { type Car, formatETB, carImage } from "@/data/cars";

import { Link } from "@tanstack/react-router";

export function CarCard({ car }: { car: Car }) {
  return (
    <article className="card-surface rounded-2xl overflow-hidden group hover:-translate-y-1 transition-all duration-300 hover:border-primary/50">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        {carImage(car) ? <img
          src={carImage(car)}
          alt={`${car.brand} ${car.name}`}
          loading="lazy"
          width={800}
          height={600}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        /> : <div className="w-full h-full grid place-items-center text-muted-foreground">Image coming soon</div>}
        {car.badge && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2.5 py-1 rounded-md">
            {car.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 bg-background/80 backdrop-blur text-xs font-mono px-2 py-1 rounded-md border border-border">
          {car.year}
        </span>
      </div>
      <div className="p-5">
        <p className="text-xs uppercase tracking-wider text-accent font-semibold">{car.brand}</p>
        <h3 className="text-xl font-bold mt-1">{car.name}</h3>
        <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-muted-foreground">
          <div><span className="block text-foreground font-medium">{car.km.toLocaleString()} km</span>Mileage</div>
          <div><span className="block text-foreground font-medium">{car.transmission.slice(0,4)}</span>Trans</div>
          <div><span className="block text-foreground font-medium">{car.fuel}</span>Fuel</div>
        </div>
        <div className="mt-5 flex items-end justify-between gap-2">
          <div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Price</p>
            <p className="text-2xl font-bold font-mono tabular-nums text-gradient-gold">
              {formatETB(car.price)} <span className="text-xs text-muted-foreground font-sans">ETB</span>
            </p>
          </div>
          <Link to="/cars/$carId" params={{carId:car.id}} className="text-xs font-semibold px-3 py-2 rounded-md bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors">
            View →
          </Link>
        </div>
      </div>
    </article>
  );
}
