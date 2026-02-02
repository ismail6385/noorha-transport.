# 📝 Service Pages FAQ Addition - Progress

**Date:** 2026-01-31  
**Task:** Add FAQ sections with accordions to all service pages

---

## ✅ Completed Pages (4/9)

### 1. `/services/dammam-to-bahrain-taxi` ✅
- **Status:** Already had FAQs
- **Questions:** 5 FAQs about causeway, visa, pricing, return trips, toll

### 2. `/services/khobar-to-bahrain-taxi` ✅
- **Status:** Already had FAQs  
- **Questions:** Similar to Dammam-Bahrain

### 3. `/services/dammam-airport-taxi` ✅
- **Status:** Just added
- **Questions:** 6 FAQs about airport transfers, flight tracking, waiting time, meet & greet, child seats

### 4. `/services/dammam-to-riyadh-taxi` ✅
- **Status:** Just added
- **Questions:** 6 FAQs about intercity travel, journey time, rest stops, return trips, pricing

---

## 🔄 Remaining Pages (5/9)

### 5. `/services/jubail-to-bahrain-taxi`
**Suggested FAQs:**
- How much is taxi from Jubail to Bahrain?
- How long does it take from Jubail to Bahrain?
- Do you pick up from Jubail Industrial City?
- Is the causeway toll included?
- Can I book for SABIC/Aramco employees?

### 6. `/services/jubail-to-riyadh-taxi`
**Suggested FAQs:**
- What is the fare from Jubail to Riyadh?
- How long is the journey?
- Do you serve Jubail Industrial Area?
- Are rest stops included?
- Can I book for corporate travel?

### 7. `/services/khobar-to-riyadh-taxi`
**Suggested FAQs:**
- How much does a taxi from Khobar to Riyadh cost?
- What is the journey time?
- Do you pick up from Al Khobar Corniche area?
- Are rest stops available?
- Can I book a return trip?

### 8. `/services/chauffeur-service`
**Suggested FAQs:**
- What is hourly chauffeur service?
- How much does chauffeur service cost per hour?
- What is the minimum booking duration?
- Can I book for multiple days?
- Do you provide chauffeurs for business meetings?
- Are drivers English speaking?

### 9. `/services/corporate-transport`
**Suggested FAQs:**
- Do you offer corporate accounts?
- What vehicles are available for corporate use?
- Can we get monthly invoicing?
- Do you provide airport transfers for employees?
- Is there a discount for bulk bookings?
- Can we book recurring trips?

---

## Implementation Pattern

Each FAQ section follows this structure:

```tsx
// 1. Import Accordion
import Accordion from "@/components/Accordion";

// 2. Add FAQs data array
const faqs = [
    {
        question: "Question here?",
        answer: "Answer here."
    },
    // ... more FAQs
];

// 3. Add FAQ section before Footer
{/* FAQs */}
<div className="py-24 sm:py-32 bg-white border-t border-zinc-200">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold leading-10 tracking-tight text-zinc-900 mb-10 text-center">
                Frequently Asked Questions
            </h2>
            <Accordion items={faqs} />
        </div>
    </div>
</div>
```

---

## Next Steps

1. ✅ Add FAQs to Jubail to Bahrain page
2. ✅ Add FAQs to Jubail to Riyadh page
3. ✅ Add FAQs to Khobar to Riyadh page
4. ✅ Add FAQs to Chauffeur Service page
5. ✅ Add FAQs to Corporate Transport page
6. ✅ Update SESSION_2026-01-31.md with this task
7. ✅ Test all FAQ accordions

---

## Files Modified So Far

1. `src/app/services/dammam-airport-taxi/page.tsx` - Added 6 FAQs
2. `src/app/services/dammam-to-riyadh-taxi/page.tsx` - Added 6 FAQs

**Total:** 2 pages updated, 5 remaining
