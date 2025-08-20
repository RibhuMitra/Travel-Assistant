"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { Map, Satellite } from "lucide-react";

export default function Sidebar() {
  const [zoom, setZoom] = useState(100);
  const [price, setPrice] = useState([250]); // midpoint
  const [layers, setLayers] = useState({
    hotels: false,
    poi: false,
    transport: false,
    routes: false,
  });

  return (
    <Card className="w-72 shadow-lg rounded-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Map className="w-5 h-5" /> Map Controls
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Map View Toggle */}
        <div>
          <label className="text-sm font-medium">Map View</label>
          <div className="flex gap-2 mt-2">
            <Button variant="secondary" className="flex-1 gap-1">
              <Map className="w-4 h-4" /> Map
            </Button>
            <Button variant="outline" className="flex-1 gap-1">
              <Satellite className="w-4 h-4" /> Satellite
            </Button>
          </div>
        </div>

        {/* Zoom Level */}
        <div>
          <label className="text-sm font-medium">Zoom Level</label>
          <div className="flex items-center justify-between mt-2">
            <Button size="icon" variant="outline" onClick={() => setZoom(Math.max(50, zoom - 10))}>
              -
            </Button>
            <span className="text-sm">{zoom}%</span>
            <Button size="icon" variant="outline" onClick={() => setZoom(Math.min(200, zoom + 10))}>
              +
            </Button>
          </div>
        </div>

        {/* Map Layers */}
        <div>
          <label className="text-sm font-medium">Map Layers</label>
          <div className="mt-2 space-y-2">
            {Object.entries(layers).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="capitalize">{key.replace("poi", "Points of Interest")}</span>
                <Switch
                  checked={value}
                  onCheckedChange={(checked) => setLayers({ ...layers, [key]: checked })}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Price Filter */}
        <div>
          <label className="text-sm font-medium">Price Filter (per night)</label>
          <Slider
            value={price}
            onValueChange={setPrice}
            min={0}
            max={500}
            step={10}
            className="mt-4"
          />
          <div className="flex justify-between text-xs mt-1">
            <span>${0}</span>
            <span>${500}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
