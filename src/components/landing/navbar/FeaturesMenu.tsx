"use client";

import {
  PhoneCall,
  BookOpen,
  Layers3,
  BarChart3,
  Globe2,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MenuContainer } from "./MenuContainer";
import { FeatureItem, ShieldIcon } from "./MenuCommon";

export function FeaturesMenu() {
  return (
    <MenuContainer>
      <div className="grid grid-cols-3 gap-6 text-sm">
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-muted-foreground">
            VOICE AGENTS
          </p>
          <div className="space-y-2">
            <FeatureItem
              icon={<PhoneCall className="h-5 w-5" />}
              label="Beauty industry"
              desc="Salons, barbers, nails, brows – booking, rescheduling, reminders 24/7"
            />
            <FeatureItem
              icon={<BookOpen className="h-5 w-5" />}
              label="Medical services"
              desc="Clinics, dental, med-spa: scheduling, insurance, call handling"
            />
            <FeatureItem
              icon={<Layers3 className="h-5 w-5" />}
              label="Home repair & maintenance"
              desc="Electricians, plumbing, HVAC, roofers – urgent requests and phone leads"
            />
            <FeatureItem
              icon={<BarChart3 className="h-5 w-5" />}
              label="Automotive services"
              desc="Auto shops, detailing, towing, tire service – call intake and routing"
            />
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-muted-foreground">
            SERVICE NICHES
          </p>
          <div className="space-y-2">
            <FeatureItem
              icon={<Globe2 className="h-5 w-5" />}
              label="Restaurants & delivery"
              desc="Restaurants, cafes, delivery – reservations, orders, menu inquiries"
            />
            <FeatureItem
              icon={<Zap className="h-5 w-5" />}
              label="Real estate & construction"
              desc="Realtors, developers, renovations – leads, showings, property status"
            />
            <FeatureItem
              icon={<PhoneCall className="h-5 w-5" />}
              label="Education & training"
              desc="Online schools, tutors, academies – enrollment and scheduling"
            />
            <FeatureItem
              icon={<Layers3 className="h-5 w-5" />}
              label="Logistics & transportation"
              desc="Dispatching, tracking, cargo and flight status updates"
            />
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-muted-foreground">
            GROWTH SEGMENTS
          </p>
          <div className="space-y-2">
            <FeatureItem
              icon={<ShieldIcon />}
              label="Legal & insurance"
              desc="Lawyers, insurance, brokers – initial intake and case qualification"
            />
            <FeatureItem
              icon={<BarChart3 className="h-5 w-5" />}
              label="Chains & franchises"
              desc="Cleaning franchises, services, fitness – unified script for all locations"
            />
            <FeatureItem
              icon={<BookOpen className="h-5 w-5" />}
              label="Government & nonprofit"
              desc="Government agencies, NGOs – queues, schedules, application status"
            />
          </div>

          <div className="mt-4 rounded-xl bg-accent p-3">
            <p className="text-[15px] font-semibold text-foreground">
              20+ ready-made voice niches
            </p>
            <p className="mt-1 text-[14px] text-muted-foreground">
              Handmade food, Tourism & Travel, Fix & Flip, Network Marketing and
              other industries are already packaged into STARMS AI templates
            </p>
            <Button className="mt-3 h-8 rounded-lg bg-[var(--brand)] px-3 text-xs font-medium text-[var(--brand-foreground)] hover:opacity-90">
              View all industries
            </Button>
          </div>
        </div>
      </div>
    </MenuContainer>
  );
}