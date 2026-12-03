<template>
  <section id="premium" class="premium">
    <div class="container">
      <div class="premium__header">
        <h2 class="premium__title">{{ premiumSection.title }}</h2>
        <p class="premium__subtitle">{{ premiumSection.subtitle }}</p>
      </div>
      <ul class="premium__features">
        <li v-for="feature in premiumSection.features" :key="feature" class="premium__feature">
          {{ feature }}
        </li>
      </ul>

      <div class="premium__plans">
        <div class="premium__plan premium__plan--monthly">
          <h3 class="premium__plan-title">{{ t('premium.plans.monthly.title') }}</h3>
          <div class="premium__plan-price">
            <span class="premium__plan-amount">{{ t('premium.plans.monthly.price') }}</span>
            <span class="premium__plan-period">{{ t('premium.plans.monthly.period') }}</span>
          </div>
          <p class="premium__plan-description">{{ t('premium.plans.monthly.description') }}</p>
        </div>

        <div class="premium__plan premium__plan--annual">
          <span class="premium__plan-badge">{{ t('premium.plans.annual.badge') }}</span>
          <h3 class="premium__plan-title">{{ t('premium.plans.annual.title') }}</h3>
          <div class="premium__plan-price">
            <span class="premium__plan-amount">{{ t('premium.plans.annual.price') }}</span>
            <span class="premium__plan-period">{{ t('premium.plans.annual.period') }}</span>
          </div>
          <p class="premium__plan-description">{{ t('premium.plans.annual.description') }}</p>
          <p class="premium__plan-savings">{{ t('premium.plans.annual.savings') }}</p>
        </div>
      </div>

      <button class="premium__cta" @click="handlePremiumCtaClick">{{ premiumSection.cta }}</button>
    </div>

    <BottomDialog v-model="isDialogOpen" :title="$t('premium.title')">
      <PremiumPage />
    </BottomDialog>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { trackEvent, trackPremiumCta } from '@/services/analytics'
import BottomDialog from '@/components/BottomDialog.vue'
import PremiumPage from '@/pages/PremiumPage.vue'

const { t } = useI18n()

const isDialogOpen = ref(false)

const handlePremiumCtaClick = () => {
  trackEvent(trackPremiumCta('premium-section'))
  isDialogOpen.value = true
}

const premiumSection = {
  title: t('premium.title'),
  subtitle: t('premium.subtitle'),
  features: [
    t('premium.features.adFree'),
    t('premium.features.analytics'),
    t('premium.features.support'),
    t('premium.features.earlyAccess'),
  ],
  cta: t('premium.cta'),
}
</script>

<style scoped lang="scss">
@use '@/style/variables' as *;

.premium {
  padding-block: $space-20;
  background: $gradient-section;
  border-top: 1px solid $color-border;
  border-bottom: 1px solid $color-border;
  width: 100%;

  @media (min-width: 1024px) {
    .container {
      max-width: 100%;
      padding-inline: $space-8;
    }
  }

  &__header {
    text-align: center;
    margin-bottom: $space-12;
    margin-inline: auto;

    @media (min-width: 1024px) {
      max-width: none;
    }
  }

  &__title {
    font-size: $text-4xl;
    font-weight: $weight-extrabold;
    margin-bottom: $space-4;
  }

  &__subtitle {
    font-size: $text-lg;
    color: $color-text-secondary;
  }

  &__features {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: $space-6;
    list-style: none;
    padding: 0;
    margin-bottom: $space-12;
    margin-inline: auto;

    @media (min-width: 1024px) {
      max-width: none;
    }
  }

  &__feature {
    font-size: $text-base;
    color: $color-text-secondary;
    opacity: 0;
    transform: translateY(12px);
    animation: staggerFadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;

    @media (prefers-reduced-motion: reduce) {
      opacity: 1;
      transform: none;
      animation: none;
    }
  }

  &__feature:nth-child(1) { animation-delay: 0ms; }
  &__feature:nth-child(2) { animation-delay: 80ms; }
  &__feature:nth-child(3) { animation-delay: 160ms; }
  &__feature:nth-child(4) { animation-delay: 240ms; }
  &__feature:nth-child(5) { animation-delay: 320ms; }
  &__feature:nth-child(6) { animation-delay: 400ms; }

  &__cta {
    display: block;
    margin-inline: auto;
    padding: $space-4 $space-8;
    font-size: $text-lg;
    font-weight: $weight-bold;
    color: $color-text;
    background: $gradient-btn-primary;
    border: none;
    border-radius: $radius-md;
    cursor: pointer;
    transition: background-color $transition-fast, transform $transition-fast, box-shadow $transition-base;
    box-shadow: $shadow-primary-glow;
    will-change: box-shadow;
    animation: glowPulse 3s ease-in-out infinite;

    &:hover {
      background: $gradient-btn-primary-hover;
      transform: scale(1.05) translateY(-2px);
    }

    &:active {
      transform: scale(0.97) translateY(0);
    }

    @media (prefers-reduced-motion: reduce) {
      animation: none;
      transition: background-color $transition-fast;
      &:hover {
        transform: none;
      }
    }
  }

  &__plans {
    display: flex;
    flex-direction: column;
    gap: $space-6;
    margin-bottom: $space-12;

    @media (min-width: 768px) {
      flex-direction: row;
    }

    @media (min-width: 1024px) {
      gap: $space-8;
    }
  }

  &__plan {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: $space-6 $space-4;
    border: 1px solid $color-border;
    border-radius: $radius-lg;
    background: $color-surface;
    flex: 1;

    &:hover {
      border-color: $color-primary;
    }
  }

  &__plan--annual {
    border-color: $color-primary;
    background: linear-gradient(135deg, rgba($color-primary, 0.05) 0%, $color-surface 100%);
  }

  &__plan-badge {
    display: inline-block;
    font-size: $text-sm;
    font-weight: $weight-bold;
    color: $color-primary;
    background: rgba($color-primary, 0.1);
    padding: $space-1 $space-3;
    border-radius: $radius-full;
    margin-bottom: $space-3;
    text-transform: uppercase;
  }

  &__plan-title {
    font-size: $text-xl;
    font-weight: $weight-bold;
    color: $color-text;
    margin: 0 0 $space-3 0;
  }

  &__plan-price {
    display: flex;
    align-items: baseline;
    gap: $space-1;
    margin-bottom: $space-3;
  }

  &__plan-amount {
    font-size: $text-2xl;
    font-weight: $weight-extrabold;
    color: $color-text;
  }

  &__plan-period {
    font-size: $text-base;
    color: $color-text-secondary;
  }

  &__plan-description {
    font-size: $text-sm;
    color: $color-text-secondary;
    margin: 0 0 $space-4 0;
  }

  &__plan-savings {
    font-size: $text-sm;
    font-weight: $weight-semibold;
    color: $color-primary;
    margin: 0;
  }

  @media (min-width: 1024px) {
    &__plan {
      padding: $space-8 $space-6;
    }

    &__plan-title {
      font-size: $text-2xl;
    }

    &__plan-amount {
      font-size: $text-3xl;
    }
  }
}
</style>