import { IconifyIconComponent } from '../shared/components/icon/iconify-icon';
import { Component, OnDestroy } from '@angular/core';
import { Breadcrumb } from '../layouts/breadcrumb/breadcrumb';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface PricingFeature {
  text: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annuallyPrice: number;
  icon: string;
  features: PricingFeature[];
  isPopular?: boolean;
  target?: string;
}

@Component({
  selector: 'app-subscription-plan',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, IconifyIconComponent],
  templateUrl: './subscription-plan.html',
  styleUrl: './subscription-plan.css',
  })
export class SubscriptionPlan implements OnDestroy {
  isAnnually: boolean = false;

  pricingPlans: PricingPlan[] = [
    {
      id: 'basic',
      name: 'Basic',
      target: 'For individuals',
      description: 'Lorem ipsum dolor sit amet doloroli sitiol conse ctetur adipiscing elit.',
      monthlyPrice: 99,
      annuallyPrice: 990,
      icon: 'assets/images/icons/price-icon1.png',
      features: [
        { text: 'All analytics features' },
        { text: 'Up to 250,000 tracked visits' },
        { text: 'Normal support' },
        { text: 'Up to 3 team members' }
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      target: 'For startups',
      description: 'Lorem ipsum dolor sit amet doloroli sitiol conse ctetur adipiscing elit.',
      monthlyPrice: 199,
      annuallyPrice: 1990,
      icon: 'assets/images/icons/price-icon2.png',
      features: [
        { text: 'All analytics features' },
        { text: 'Up to 250,000 tracked visits' },
        { text: 'Normal support' },
        { text: 'Up to 3 team members' }
      ],
      isPopular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      target: 'For big companies',
      description: 'Lorem ipsum dolor sit amet doloroli sitiol conse ctetur adipiscing elit.',
      monthlyPrice: 399,
      annuallyPrice: 3990,
      icon: 'assets/images/icons/price-icon3.png',
      features: [
        { text: 'All analytics features' },
        { text: 'Up to 250,000 tracked visits' },
        { text: 'Normal support' },
        { text: 'Up to 3 team members' }
      ]
    }
  ];

  ngOnDestroy() {
    // Clean up if needed
  }
}