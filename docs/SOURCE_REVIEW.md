# Source Review

## Purpose and Review Status

AI Advice Nurse uses 18 reference summaries stored in data/sources.json.
The application retrieves from these local summaries rather than searching
the internet during a conversation.

Review date: December 6, 2026, Pacific time.

## Source Suitability Ratings

The ratings describe usefulness for this project, not measured medical
accuracy.

- 3: Established health publisher with directly relevant consumer guidance.
- 2: Established health publisher with specialized or clinician-facing guidance.
- 1: Insufficient authority or relevance for inclusion.

## Source Verification Findings

| ID | Source | Publisher | Rating | Verification findings |
|---|---|---|---|---|
| S01 | Common Cold | MedlinePlus | 3 | Checked. Supports a viral cause, common symptoms, symptom relief, and the absence of a cure. The chatbot should not identify a cold with certainty from symptoms alone. |
| S02 | Flu | MedlinePlus | 3 | Checked. Supports the description of influenza, common symptoms, possible complications, and overlap with other respiratory illnesses. Symptoms should not be presented as confirmation of flu. |
| S03 | Allergy | MedlinePlus | 3 | Checked. Supports common allergens, variable symptoms, trigger avoidance, and the distinction between ordinary allergies and severe reactions. General allergy symptoms should not automatically be labeled an emergency. |
| S04 | Allergic rhinitis | MedlinePlus | 3 | Checked. Supports the relationship between allergen exposure, sneezing, itching, watery eyes, and nasal symptoms. Suitable for explaining possible seasonal allergies without confirming a diagnosis. |
| S05 | Allergic rhinitis self-care | MedlinePlus | 3 | Checked. Supports reducing allergen exposure and general medication categories. Detailed household instructions require the relevant supporting guidance; the short summary does not support every possible avoidance recommendation. |
| S06 | Antihistamines for allergies | MedlinePlus | 3 | Checked. Supports drowsiness warnings, caution with driving, and discussing medication suitability with a professional. The chatbot should not turn this information into personalized dosing advice. |
| S07 | Cold and Cough Medicines | MedlinePlus | 3 | Checked. Supports symptom relief rather than a cure and warns about overlapping active ingredients. Appropriate for explaining why users should read labels and consult a pharmacist before combining products. |
| S08 | Signs and Symptoms of Flu | CDC | 3 | Checked. Supports the project's adult warning-sign examples, including breathing difficulty, persistent chest discomfort, confusion, seizures, lack of urination, and symptoms that improve and then worsen. The warning list is not exhaustive. |
| S09 | Flu: What To Do If You Get Sick | CDC | 3 | Checked. Distinguishes mild illness from situations requiring prompt professional advice or emergency care. The chatbot should not suggest emergency treatment for every mild flu-like illness. |
| S10 | People at Increased Risk for Flu Complications | CDC | 3 | Checked. Supports additional caution for older adults, pregnancy, certain chronic conditions, and weakened immunity. The source identifies particular pediatric risk groups; the project's referral of all children is also an adult-scope limitation. |
| S11 | Treatment of Flu | CDC | 3 | Checked. Supports prescription antiviral treatment, greater benefit from early treatment, and clinician involvement. Early treatment should not be described as an absolute deadline after which treatment never helps. |
| S12 | Manage Common Cold | CDC | 3 | Checked. Supports comfort measures, the lack of a cold cure, and seeking care for concerning or persistent symptoms. Cold-like symptoms can have other causes. |
| S13 | Preventing Spread of Respiratory Viruses When You Are Sick | CDC | 3 | Checked. Return guidance requires both overall improvement and no fever without fever-reducing medication for at least 24 hours. Added precautions apply for the next five days. Healthcare settings have separate guidance. |
| S14 | Antibiotic Do's and Don'ts | CDC | 3 | Checked. Supports that antibiotics do not treat viral colds or flu and should not be shared or saved for later use. The chatbot should leave decisions about bacterial infections to a clinician. |
| S15 | Anaphylaxis | MedlinePlus | 3 | Checked. Supports immediate emergency help for a suspected severe allergic reaction. The chatbot should distinguish dangerous airway or systemic symptoms from isolated ordinary allergy symptoms. |
| S16 | Cuts and Puncture Wounds | MedlinePlus | 3 | Checked. Supports basic minor-wound care and professional assessment for deep, contaminated, or otherwise concerning wounds. Severe or uncontrolled bleeding requires emergency help. |
| S17 | Cuts and Scrapes: First Aid | Mayo Clinic | 3 | Checked with qualifications. Petroleum jelly and antibiotic ointment are presented as options; antibiotic ointment is not mandatory and may cause a rash. The page also distinguishes very minor scrapes that may not need covering. |
| S18 | Clinical Guidance for Wound Management to Prevent Tetanus | CDC | 2 | Checked with an audience limitation. This is clinician-facing guidance. It supports the importance of wound care and vaccination history and states that antibiotics are not recommended for tetanus prevention. The chatbot should not decide an individual vaccination schedule. |

## Source URLs

- S01: https://medlineplus.gov/commoncold.html
- S02: https://medlineplus.gov/flu.html
- S03: https://medlineplus.gov/allergy.html
- S04: https://medlineplus.gov/ency/article/000813.htm
- S05: https://medlineplus.gov/ency/patientinstructions/000547.htm
- S06: https://medlineplus.gov/ency/patientinstructions/000549.htm
- S07: https://medlineplus.gov/coldandcoughmedicines.html
- S08: https://www.cdc.gov/flu/signs-symptoms/index.html
- S09: https://www.cdc.gov/flu/takingcare/
- S10: https://www.cdc.gov/flu/highrisk/index.htm
- S11: https://www.cdc.gov/flu/treatment/index.html
- S12: https://www.cdc.gov/common-cold/treatment/index.html
- S13: https://www.cdc.gov/respiratory-viruses/prevention/precautions-when-sick.html
- S14: https://www.cdc.gov/antibiotic-use/about/index.html
- S15: https://medlineplus.gov/ency/article/000844.htm
- S16: https://medlineplus.gov/ency/article/000043.htm
- S17: https://www.mayoclinic.org/first-aid/first-aid-cuts/basics/art-20056711
- S18: https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html

## Corrections and Qualifications to Confirm

Before final submission, confirm that the local summaries and chatbot
behavior preserve these points:

1. S13 should state that both overall improvement and being fever-free
   without fever-reducing medicine apply over at least 24 hours.

2. S17 should not present antibiotic ointment as required for every
   small wound. It should preserve the source's qualifications about
   covering very minor scrapes.

3. S18 should distinguish tetanus prevention from antibiotic treatment
   and leave vaccination decisions to a healthcare professional.

4. Allergy responses should not describe isolated widespread hives as
   automatically equivalent to anaphylaxis.

5. Detailed advice must be supported by the retrieved material.
   A general instruction to reduce allergen exposure does not support
   every specific household recommendation.

6. Emergency responses should show references relevant to the warning
   described, rather than attaching the same unrelated references to
   every emergency message.

These are review findings. This document does not establish that every
corresponding code or summary change has already been implemented.

## Handling Conflicting Information

When sources appear to disagree, first compare their intended audience,
the type and severity of the condition, and the purpose of the advice.

For example, recommendations about ointment for minor wound care address
a different question from recommendations about preventing tetanus.
They should not be combined into a claim that antibiotic ointment
prevents tetanus.

Some differences are genuine qualifications. One source may recommend
covering a wound generally while another excludes very minor scrapes.
The chatbot should preserve those qualifications instead of presenting
one instruction as universal.

If a disagreement remains unresolved, leave the disputed treatment
recommendation out of the summary and direct the user to a professional.
Do not choose a recommendation simply because more retrieved pages repeat it.

## Attribution and Reuse

Source reliability and permission to reuse content are separate issues.

MedlinePlus identifies its health-topic summaries as public-domain
content, but its medical encyclopedia material includes copyrighted
content licensed for use on MedlinePlus. We should not treat every
MedlinePlus page as freely reusable.

CDC states that most agency information is public domain, with exceptions.
Its reuse guidance requires attribution and a clear statement that use
does not imply agency endorsement. Original information is available
without charge on the CDC website.

Mayo Clinic content is subject to its terms of use. This review does not
establish permission to reproduce its articles or create a reusable
collection of copied content.

The project uses short summaries and links rather than full articles.
Using paraphrases does not automatically resolve every permission issue.
Reuse clearance for protected material remains a separate team check.

Suggested attribution:

"Sources include CDC and MedlinePlus, National Library of Medicine.
Original CDC information is available free of charge on CDC.gov.
This educational project is not endorsed by CDC, HHS, the U.S.
Government, MedlinePlus, or Mayo Clinic."

Publisher policies:

- MedlinePlus:
  https://medlineplus.gov/about/using/usingcontent/
- CDC:
  https://www.cdc.gov/other/agencymaterials.html
- Mayo Clinic:
  https://www.mayoclinic.org/about-this-site/terms-conditions-use-policy

## Review Limitations and Team Sign-Off

This review checks source suitability and important content claims.
It does not certify the medical accuracy of every generated response.

Source-ID validation only establishes that an ID belongs to the
retrieved collection. It does not establish that the reference supports
every statement in the answer.

The local summaries are not automatically updated when a publisher
changes a page. Future evaluations should record the source collection
used for that run.