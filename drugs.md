# Drug reference: parsed by build.py.
# "@alias name lo-key" maps a condition to the LO that covers it (lo-key = week id + LO number).
# "# id | Category title" starts a category; "## Name | examples" starts a drug.
# use: Text {alias}; Text {alias}    how: mechanism    se: a; b; c    sewhy: why those side effects happen
# ci: Condition {alias} :: why it's contraindicated || wrong ~ note | wrong ~ note | wrong ~ note    cau: same, for cautions
# howx: wrong ~ note | wrong ~ note | wrong ~ note   (three wrong mechanisms for the multiple-choice question)
# Wrong options are hand-written: same style and length as the right answer, plausible for this drug or condition,
# never another question's answer (build.py checks), each with a short note saying why it's wrong.

@alias asthma y2-204-6
@alias asthma-rx y2-204-7
@alias asthma-acute y2-204-8
@alias copd y1-103-3
@alias copd-rx y1-103-4
@alias wheeze-child y2-204-5
@alias hf y2-211-5
@alias hf-rx y2-211-3
@alias heartblock y1-108-3
@alias arrhythmia y1-108-3
@alias acs y1-134-1
@alias acs-rx y1-134-4
@alias stemi y2-212-25
@alias postmi y2-212-26
@alias postmi-dep y2-212-27
@alias htn y1-134-5
@alias htn-rx y1-134-6
@alias ras y1-134-5
@alias aortic y1-147-2
@alias mitral y1-147-3
@alias endocarditis y2-205-3
@alias syncope y1-108-1
@alias hypovol y1-135-1
@alias fluids y1-135-3
@alias shock y1-135-6
@alias sepsis y1-140-2
@alias anaphylaxis y1-140-3
@alias pressors y1-140-4
@alias hypersens y1-131-3
@alias pud y1-104-1
@alias pud-rx y1-104-3
@alias oesoph y1-104-7
@alias ckd y1-135-5
@alias aki y2-220-2
@alias renal-drugs y2-220-6
@alias crcl y2-220-16
@alias ue y1-135-4
@alias gout y1-125-1
@alias gout-rx y1-125-3
@alias t2dm y1-139-2
@alias t2dm-mgmt y1-139-3
@alias t2dm-rx y1-139-8
@alias microvasc y1-139-7
@alias hypo y1-139-6
@alias dka y2-205-20
@alias insulin y2-238-7
@alias pancreatitis y1-132-1
@alias thyroid y1-126-2
@alias adrenal y1-126-3
@alias calcium y1-126-4
@alias pregnancy y1-114-1
@alias preeclampsia y1-114-2
@alias labour y1-114-3
@alias termination y1-114-4
@alias aph y2-212-24
@alias child y1-110-1
@alias newborn y1-110-3
@alias neonatal-inf y2-202-12
@alias g6pd y1-110-6
@alias elderly y1-116-2
@alias dementia y2-209-1
@alias dementia-rx y2-209-7
@alias pd y2-221-17
@alias pd-rx y2-221-19
@alias epilepsy y2-230-1
@alias aed y2-230-4
@alias myasthenia y1-113-3
@alias tendon y1-113-2
@alias glaucoma y1-142-4
@alias eye-rx y1-142-2
@alias redeye y1-142-3
@alias eye y1-142-1
@alias retention y1-141-3
@alias prostate y1-141-2
@alias male y1-141-1
@alias incontinence y2-212-7
@alias migraine y1-109-3
@alias neuropathy y1-109-2
@alias stroke y2-231-1
@alias ich y2-209-21
@alias thrombolysis y2-209-27
@alias bleeding y1-138-3
@alias anticoag y1-138-4
@alias thrombophilia y1-138-1
@alias vte y2-213-3
@alias pe y2-213-7
@alias ali y2-210-7
@alias pad y2-210-4
@alias aaa y2-210-8
@alias liver y2-229-3
@alias liver-fn y2-229-9
@alias alcohol y2-229-7
@alias cdiff y1-145-2
@alias dysentery y1-102-1
@alias diarrhoea-rx y1-102-3
@alias ibd y1-145-1
@alias ibd-rx y1-145-4
@alias toxicmega y1-145-3
@alias obstruction y2-206-27
@alias constipation y2-206-2
@alias laxatives y2-206-3
@alias ibs-rx y2-206-9
@alias coeliac y2-206-13
@alias refeeding y2-206-10
@alias tb y1-128-4
@alias pneumonia y1-128-3
@alias hepb y1-131-4
@alias hiv y2-205-11
@alias hiv-rx y2-205-13
@alias abx y1-130-2
@alias amr y2-205-5
@alias uti y2-205-10
@alias skin-inf y1-130-13
@alias neutropenia y2-205-1
@alias candida y2-205-2
@alias antifungal y2-205-4
@alias antiviral y1-116-5
@alias covid y1-116-4
@alias malaria y2-201-11
@alias hearing y2-208-2
@alias vertigo y2-208-3
@alias depression y1-119-1
@alias antidep y1-119-2
@alias bipolar y2-239-11
@alias psychosis y2-239-6
@alias anxiety y2-239-14
@alias selfharm y1-127-2
@alias pain y2-219-2
@alias opioid-switch y2-219-21
@alias trauma-pain y1-107-6
@alias palliative y1-146-3
@alias resp-failure y2-207-5
@alias hypovent y2-207-4
@alias pleural y1-106-1
@alias osteoporosis y2-210-31
@alias ra y1-115-3
@alias steroids y2-237-4
@alias gca y2-237-6
@alias ms y1-133-3
@alias scd y1-133-1
@alias hmb y2-212-1
@alias subfert y2-212-2
@alias ectopic y2-212-3
@alias sti y2-212-5
@alias menopause y2-212-10
@alias hrt y2-212-13
@alias pid y2-212-21
@alias breastca y2-228-1
@alias gynca y2-228-7
@alias antiemetic y2-228-10
@alias obesity y1-112-3
@alias lipids y1-112-4
@alias anaemia y2-226-5
@alias anaemia-type y2-226-16
@alias smoking y2-213-8
@alias pah y2-213-5
@alias cf y2-240-13
@alias hyperthermia y1-130-6
@alias interactions y1-130-5
@alias vaccine y1-131-1
@alias skin-reaction y2-227-11
@alias acne y2-227-12
@alias stones y1-111-4
@alias haematuria y1-111-3
@alias stroke-territory y2-209-29
@alias genetics y1-110-6
@alias spinal y1-133-1
@alias hsv-enceph y2-221-5
@alias meningitis y2-221-9
@alias arrest y1-140-1

# cardio | Heart & blood pressure

## ACE inhibitors | ramipril, lisinopril, enalapril
use: Hypertension {htn-rx}; Heart failure {hf-rx}; After MI {postmi}; Diabetic kidney disease {microvasc}
how: Block ACE → ↓ angiotensin II and aldosterone; ↑ bradykinin
howx: Block renin → ↓ angiotensin I and aldosterone; ↑ bradykinin ~ Renin actually rises on ACE inhibitors; they act a step later, on angiotensin-converting enzyme. | Block ACE → ↑ angiotensin II breakdown; ↓ bradykinin ~ Bradykinin rises, not falls: ACE normally breaks it down (hence the cough). | Block aldosterone synthesis in the adrenal → ↓ Na⁺ retention; ↑ K⁺ loss ~ Aldosterone falls only indirectly, and K⁺ is retained, not lost.
se: Dry cough; Hyperkalaemia; ↑ creatinine / AKI; First-dose hypotension; Angioedema (rare)
sewhy: ACE also breaks down bradykinin, so it builds up (cough, angioedema). Less angiotensin II dilates the efferent arteriole (creatinine rises) and lowers BP (first-dose hypotension), and less aldosterone means the kidney keeps potassium.
ci: Pregnancy {pregnancy} :: Fetotoxic in 2nd–3rd trimester: fetal renal failure, oligohydramnios, skull defects || Cross into breast milk and cause neonatal hypotension ~ That's about breastfeeding (enalapril is actually used then); the harm is to the fetal kidneys in pregnancy. | Raise uterine bradykinin → preterm contractions and labour ~ No: the harm is fetal renal failure, oligohydramnios and skull defects. | Raise maternal angiotensin II → pre-eclampsia in the 3rd trimester ~ They lower angiotensin II; the danger is fetotoxicity in the 2nd–3rd trimester.
ci: Bilateral renal artery stenosis {ras} :: GFR depends on angiotensin II constricting the efferent arteriole; blocking it collapses filtration → AKI || Angiotensin II dilates the afferent arteriole; removing it starves the glomerulus → ischaemic AKI ~ Angiotensin II constricts the efferent arteriole; losing that is what collapses GFR. | Rising bradykinin constricts the narrowed renal arteries, cutting renal blood flow → AKI ~ Bradykinin dilates vessels; the problem is losing efferent constriction. | Renin from the ischaemic kidneys rises further and drives malignant hypertension ~ Renin does rise, but BP falls; the danger is filtration collapsing (AKI).
ci: Previous angioedema {anaphylaxis} :: Bradykinin build-up can swell the airway || Histamine release from mast cells can swell the airway ~ ACE-inhibitor angioedema is bradykinin-driven, so antihistamines help little. | IgE antibodies to the drug cause anaphylactic swelling ~ It isn't allergic; bradykinin that ACE would normally break down builds up. | Angiotensin II build-up increases airway capillary leak ~ Angiotensin II falls on ACE inhibitors; bradykinin is what accumulates.
ci: Hyperkalaemia {ue} :: Less aldosterone means less K⁺ is excreted || They shift K⁺ out of cells into the blood ~ No shift between cells and blood; less aldosterone means the kidney keeps K⁺. | More angiotensin II means more K⁺ is reabsorbed ~ Angiotensin II falls; it's the drop in aldosterone that retains K⁺. | They block K⁺ secretion directly in the loop of Henle ~ The effect is indirect, through less aldosterone in the collecting duct.
cau: Dehydration, NSAIDs, diuretics {aki} :: "Triple whammy" for AKI: pause on sick days || Together they cause hyponatraemic seizures: stop permanently ~ The risk is AKI, and only during dehydrating illness: pause, then restart. | NSAIDs stop ACE inhibitors being absorbed, so BP control is lost ~ No absorption effect; together they cut glomerular filtration (AKI). | Dehydration plus bradykinin triggers angioedema: avoid for good ~ Angioedema isn't linked to dehydration; the issue is sick-day AKI.

## ARBs | losartan, candesartan
use: Hypertension (ACEi intolerant, or Black patients with CCB) {htn-rx}; Heart failure {hf-rx}; Diabetic kidney disease {microvasc}
how: Block angiotensin II AT1 receptors; no effect on bradykinin, so no cough
howx: Block angiotensin II AT2 receptors; raise bradykinin, but without cough ~ They block AT1 (the receptor behind vasoconstriction and aldosterone); bradykinin is unaffected. | Inhibit aldosterone synthase in the adrenal; no effect on bradykinin ~ Aldosterone falls only because AT1 receptors are blocked. | Block ACE in the kidney only, sparing lung bradykinin, so no cough ~ ARBs don't touch ACE at all; they block the AT1 receptor.
se: Hyperkalaemia; ↑ creatinine / AKI; Hypotension, dizziness; Angioedema (much rarer than with ACE inhibitors)
sewhy: ARBs cut angiotensin II action like ACE inhibitors, so they share those effects: lower BP (hypotension, dizziness), less aldosterone (potassium rises) and a relaxed efferent arteriole (creatinine rises). Unlike ACE inhibitors they don't stop bradykinin breakdown, so there's no dry cough and angioedema is much rarer.
ci: Pregnancy {pregnancy} :: Fetotoxic in 2nd–3rd trimester: fetal renal failure, oligohydramnios || Cause neonatal cough and wheeze after birth ~ The harm is fetal renal failure and oligohydramnios, as with ACE inhibitors. | Raise maternal potassium enough to cause fetal arrhythmias ~ No; they damage the fetal kidneys in the 2nd–3rd trimester. | Trigger maternal angioedema more often in pregnancy ~ Not the reason: like ACE inhibitors they are fetotoxic.
ci: Bilateral renal artery stenosis {ras} :: Removes the angiotensin II support of GFR → AKI || Raises bradykinin, constricting the stenosed arteries → AKI ~ ARBs don't raise bradykinin; GFR falls because efferent tone is lost. | Causes renal artery thrombosis behind the stenosis ~ No clotting effect; removing efferent constriction drops GFR. | Blocks renin release, so the kidneys can't respond ~ Renin rises on ARBs; the problem is losing angiotensin II's support of GFR.
ci: Combined with an ACE inhibitor {htn-rx} :: Dual RAAS blockade ↑ AKI and hyperkalaemia without benefit || ARBs stop ACE inhibitors being absorbed, so neither works ~ No absorption interaction; dual blockade adds harm without benefit. | The combination doubles bradykinin → angioedema in most patients ~ ARBs don't raise bradykinin; the harms are AKI and hyperkalaemia. | Dual RAAS blockade ↑ hyponatraemia and gout without benefit ~ The real harms are AKI and hyperkalaemia.
ci: Hyperkalaemia {ue} :: Reduces aldosterone-driven K⁺ excretion || Pushes K⁺ out of cells by blocking insulin release ~ No effect on insulin; less aldosterone means less K⁺ is excreted. | Blocks K⁺ channels in the thick ascending limb ~ The effect is through less aldosterone in the collecting duct. | Increases angiotensin II-driven K⁺ reabsorption ~ Angiotensin II's effects are blocked; aldosterone falls, so K⁺ is retained.

## Sacubitril/valsartan | Entresto (ARNI)
use: Symptomatic HFrEF instead of ACEi/ARB {hf-rx}
how: Neprilysin inhibitor (↑ natriuretic peptides) + ARB
howx: Neprilysin activator (↓ natriuretic peptides) + ARB ~ It inhibits neprilysin, so natriuretic peptides rise. | Neprilysin inhibitor (↑ natriuretic peptides) + ACE inhibitor ~ Pairing with an ACE inhibitor causes angioedema; sacubitril is paired with valsartan, an ARB. | Natriuretic peptide receptor blocker + aldosterone antagonist ~ It boosts natriuretic peptides by stopping their breakdown, and contains an ARB.
se: Hypotension; Hyperkalaemia; ↑ creatinine / AKI; Angioedema
sewhy: Valsartan is an ARB, so it has the ARB effects (hypotension, high potassium, rising creatinine). Sacubitril also stops neprilysin breaking down bradykinin, so angioedema is more likely than with an ARB alone, which is why an ACE inhibitor must be stopped 36 hours before starting.
ci: An ACE inhibitor in the last 36 h {hf-rx} :: Both raise bradykinin → angioedema || Both block AT1 receptors → severe hypotension ~ ACE inhibitors don't block AT1; the danger is bradykinin build-up. | Both raise potassium → cardiac arrest ~ Hyperkalaemia is a caution, but the 36-hour gap is about angioedema. | ACE inhibitors displace sacubitril from plasma proteins ~ No protein-binding interaction; additive bradykinin causes angioedema.
ci: Previous angioedema {anaphylaxis} :: Sacubitril stops bradykinin breakdown → airway swelling || Neprilysin block raises histamine → airway swelling ~ Not histamine: neprilysin breaks down bradykinin, so it accumulates. | Valsartan is cross-allergic with the original trigger ~ Not an allergy; sacubitril stops bradykinin being broken down. | Raised angiotensin II swells the airway ~ Valsartan blocks angiotensin II's effects; bradykinin causes the swelling.
ci: Pregnancy {pregnancy} :: Contains an ARB (fetotoxic) || Contains an ACE inhibitor (teratogenic) ~ It contains valsartan, an ARB, which is fetotoxic. | Neprilysin is needed for placental growth ~ The reason is the fetotoxic ARB component. | Natriuretic peptides trigger preterm labour ~ Not the reason; it contains an ARB.
ci: Severe liver impairment {liver} :: Reduced metabolism, raised exposure || Raised ammonia → encephalopathy ~ No ammonia effect; the liver clears it, so exposure rises. | Causes cholestatic jaundice ~ Not the reason; poor liver metabolism raises drug exposure. | Blocks albumin synthesis → oedema ~ No; the liver can't clear it, so levels rise.

## Beta-blockers | bisoprolol, atenolol, propranolol, carvedilol
use: Angina {acs-rx}; After MI {postmi}; HFrEF (bisoprolol, carvedilol) {hf-rx}; AF rate control {arrhythmia}; Migraine prophylaxis (propranolol) {migraine}; Thyrotoxicosis symptoms {thyroid}
how: Block β1 (± β2) → ↓ heart rate, contractility and renin
howx: Block β1 (± β2) → ↑ heart rate and contractility; ↓ renin ~ Blocking β1 slows the heart and weakens contraction. | Open K⁺ channels in the SA node → ↓ heart rate and renin ~ They block β-adrenoceptors; there's no direct K⁺ channel action. | Block noradrenaline release from sympathetic nerves → ↓ heart rate ~ Noradrenaline is still released; its β receptors are blocked.
se: Fatigue; Cold peripheries; Bradycardia, heart block; Hypotension; Bronchospasm; Nightmares, sleep disturbance; Erectile dysfunction; Masks hypoglycaemia
sewhy: Blocking β1 slows the heart and AV node and lowers output (bradycardia, heart block, hypotension, fatigue). Blocking β2 constricts airways and peripheral vessels (bronchospasm, cold hands), worse with non-selective drugs like propranolol than cardioselective ones like bisoprolol. They blunt the adrenergic warning signs of hypoglycaemia (tremor, palpitations), lipid-soluble ones like propranolol enter the brain (nightmares), and erectile dysfunction is a recognised effect.
ci: Asthma {asthma} :: β2 blockade constricts airways; can cause fatal bronchospasm || β1 blockade constricts airways; can cause fatal bronchospasm ~ Airway smooth muscle relaxes through β2, so blocking β2 is the danger. | Lower cardiac output means less inhaled salbutamol reaches the lungs ~ Inhaled salbutamol acts locally; β2 blockade constricts the airways. | They thicken airway mucus, plugging the small airways ~ Not the mechanism; β2 blockade constricts airway smooth muscle.
ci: 2nd/3rd-degree heart block, severe bradycardia {heartblock} :: Further slows AV conduction || Speeds AV conduction → VT ~ Beta-blockers slow AV conduction, worsening the block. | Lowers potassium, triggering ectopic beats ~ No K⁺-lowering effect; the issue is slower AV conduction. | Causes vasospasm in the nodal artery ~ Not the reason; they further slow the AV node.
ci: Acute decompensated heart failure, cardiogenic shock {hf} :: ↓ contractility worsens output; start only once stable || ↑ afterload worsens output; never use in heart failure ~ Beta-blockers are a mainstay of stable HFrEF; the issue is starting during decompensation. | Causes fluid retention, so avoid lifelong ~ Not lifelong: start once the patient is stable. | ↑ heart rate raises O₂ demand; start only once stable ~ They slow the heart; the risk is weaker contraction while decompensated.
ci: With verapamil or diltiazem {heartblock} :: Combined AV-node block → asystole || Combined K⁺ retention → hyperkalaemia ~ Neither raises K⁺ much; together they block the AV node. | Combined bronchospasm → respiratory arrest ~ Verapamil doesn't constrict airways; the danger is AV-node block. | Opposing effects on the AV node cancel out ~ They add together: profound bradycardia or asystole.
cau: Diabetes on insulin/sulfonylureas {hypo} :: Hides tremor and palpitations, the warning signs of a hypo || Hides sweating, the main warning sign of a hypo ~ Sweating is cholinergic and persists; it's tremor and palpitations that get masked. | Raises blood glucose, so insulin doses need doubling ~ Small glucose effects aside, the problem is masking hypo warning signs. | Blocks insulin release, tipping patients into DKA ~ Not DKA; they hide the adrenergic warning signs of a hypo.
cau: COPD {copd} :: Cardioselective agents are usually tolerated || Non-selective agents are preferred because they also dilate airways ~ Non-selective agents block β2 and can constrict airways; cardioselective ones are preferred. | They raise CO₂ retention, so oxygen targets must drop ~ No; cardioselective agents are usually tolerated, so don't withhold them. | All beta-blockers must be stopped once COPD is diagnosed ~ Wrong: cardioselective agents are usually tolerated (unlike in asthma).

## Dihydropyridine CCBs | amlodipine, nifedipine
use: Hypertension (≥55 or Black) {htn-rx}; Angina {acs-rx}; Pregnancy hypertension (nifedipine) {preeclampsia}
how: Block L-type Ca²⁺ channels in arterioles → vasodilation
howx: Open K⁺ channels in arterioles → vasodilation ~ That's how nicorandil and minoxidil work; amlodipine blocks L-type Ca²⁺ channels. | Block L-type Ca²⁺ channels in veins → ↓ preload ~ They mainly dilate arterioles, lowering afterload. | Raise intracellular Ca²⁺ in arterioles → vasodilation ~ Less Ca²⁺ entry relaxes smooth muscle; more Ca²⁺ would constrict it.
se: Ankle oedema; Flushing; Headache; Palpitations / reflex tachycardia; Gum hypertrophy
sewhy: They dilate arterioles strongly: flushing and headache, reflex tachycardia, and ankle oedema because arterial dilation raises capillary pressure (diuretics don't fix it). Gum overgrowth is a fibroblast effect.
ci: Severe aortic stenosis {aortic} :: Vasodilation with a fixed outflow → hypotension and syncope || Speeds valve calcification → rapid progression ~ No effect on calcification; vasodilation against a fixed outflow drops BP. | Slows the heart, cutting cardiac output ~ Dihydropyridines barely slow the heart; the issue is vasodilation. | Raises afterload, straining the left ventricle ~ They lower afterload; with a fixed valve, BP falls (syncope).
ci: Cardiogenic shock, unstable angina (short-acting nifedipine) {acs} :: Reflex tachycardia raises O₂ demand || Bradycardia lowers coronary perfusion ~ Nifedipine causes reflex tachycardia, not bradycardia. | Raises afterload on the ischaemic heart ~ It lowers afterload; the reflex tachycardia is the problem. | Promotes platelet aggregation in the coronaries ~ No platelet effect; reflex tachycardia raises O₂ demand.

## Rate-limiting CCBs | verapamil, diltiazem
use: Angina {acs-rx}; AF/SVT rate control {arrhythmia}; Cluster headache prevention (verapamil) {migraine}
how: Block L-type Ca²⁺ channels in the heart → ↓ AV conduction, rate and contractility
howx: Block Ca²⁺ release from the sarcoplasmic reticulum → ↓ contractility only ~ They block L-type channels in the cell membrane, which also slows the SA and AV nodes. | Block Na⁺ channels in the heart → ↓ AV conduction, rate and contractility ~ Na⁺ channel block is class I action; these are Ca²⁺ channel blockers (class IV). | Open cardiac K⁺ channels → hyperpolarise nodal cells and slow the rate ~ They block Ca²⁺ entry; there's no K⁺ channel opening.
se: Bradycardia; Heart block; Hypotension; Worsening heart failure; Ankle oedema; Constipation (verapamil)
sewhy: Verapamil and diltiazem act on the heart as well as the vessels: they slow the SA and AV nodes (bradycardia, heart block) and reduce contractility (worsening heart failure, hypotension), which is why they're dangerous with a beta-blocker. Their milder arteriolar dilation causes some ankle oedema (less than amlodipine), and verapamil relaxes gut smooth muscle (constipation).
ci: Heart failure with reduced EF {hf} :: Negative inotropy worsens failure || Positive inotropy exhausts the failing heart ~ They weaken contraction (negative inotropy), which worsens HFrEF. | Vasodilation causes fluid retention that worsens failure ~ The main harm in HFrEF is negative inotropy. | Raised afterload worsens failure ~ They lower afterload; the problem is weaker contraction.
ci: Heart block, sick sinus syndrome {heartblock} :: Further depresses the conducting system || Lowers K⁺, destabilising the conducting system ~ No K⁺ effect; they directly slow the SA and AV nodes. | Causes spasm of the nodal artery ~ They relieve coronary spasm; the issue is depressed nodal conduction. | Increases contractility, provoking arrhythmias ~ They reduce contractility and depress nodal conduction.
ci: With a beta-blocker {heartblock} :: Profound bradycardia or asystole || Severe hypertension from opposing effects ~ Both lower BP and heart rate; together they can stop the heart. | Severe bronchospasm ~ Verapamil doesn't constrict airways; the danger is bradycardia or asystole. | Hyperkalaemic cardiac arrest ~ Not through potassium; both block the AV node.

## Thiazide-like diuretics | indapamide, bendroflumethiazide
use: Hypertension {htn-rx}
how: Block the Na⁺/Cl⁻ co-transporter (NCC) in the distal convoluted tubule
howx: Block the Na⁺/Cl⁻ co-transporter in the proximal convoluted tubule ~ NCC sits in the distal convoluted tubule. | Block epithelial Na⁺ channels (ENaC) in the collecting duct ~ ENaC is amiloride's target; thiazides block NCC in the distal tubule. | Block Cl⁻ secretion into the distal convoluted tubule ~ They stop Na⁺/Cl⁻ being reabsorbed, not Cl⁻ being secreted.
se: Hyponatraemia; Hypokalaemia; Hypomagnesaemia; Hypercalcaemia; Raised urate / gout; Hyperglycaemia; Postural hypotension; Erectile dysfunction
sewhy: Blocking sodium reabsorption in the distal tubule loses sodium (hyponatraemia, the main danger in older people) and magnesium, and the extra sodium reaching the collecting duct is swapped for potassium (hypokalaemia). Unlike loop diuretics they increase calcium reabsorption (hypercalcaemia). They compete with urate for excretion (gout), impair insulin release partly through low potassium (hyperglycaemia), lower BP on standing, and cause erectile dysfunction.
ci: Gout {gout} :: Reduces urate excretion → attacks || Increases urate production in the liver → attacks ~ They don't raise production; they compete with urate for excretion. | Lowers urine pH so urate crystallises in joints ~ Serum urate rises because the kidney excretes less. | Raises calcium, forming crystals in joints ~ Calcium crystals cause pseudogout; thiazides trigger gout by retaining urate.
ci: Hyponatraemia or hypokalaemia {ue} :: Worsens both || Corrects both too quickly ~ They cause Na⁺ and K⁺ loss, worsening both. | Masks both on blood tests ~ No masking; they lower Na⁺ and K⁺ further. | Raises sodium but lowers potassium ~ They lower both.
ci: Hypercalcaemia {calcium} :: Reduces urinary calcium excretion || Increases gut calcium absorption ~ That's vitamin D's action; thiazides cut urinary calcium loss. | Releases calcium from bone ~ That's PTH's action; thiazides keep calcium by reducing urinary loss. | Increases PTH secretion ~ No direct PTH effect; less calcium is lost in urine.
cau: Severe renal impairment {ckd} :: Ineffective when eGFR is very low || Causes severe hyperkalaemia ~ Thiazides lower K⁺; at a low eGFR they just don't work. | Converts to a nephrotoxic metabolite ~ No toxic metabolite; they're ineffective at very low eGFR. | Too powerful: causes massive diuresis ~ The opposite: little drug reaches its site, so they don't work.

## Loop diuretics | furosemide, bumetanide
use: Heart failure congestion {hf-rx}; Acute pulmonary oedema {hf}; Fluid overload {fluids}
how: Block NKCC2 in the thick ascending limb → large natriuresis
howx: Block NKCC2 in the collecting duct → mild natriuresis ~ NKCC2 is in the thick ascending limb, and the natriuresis is large. | Block aldosterone-driven Na⁺ reabsorption in the loop of Henle → natriuresis ~ Aldosterone acts in the collecting duct; loop diuretics block NKCC2. | Hold water in the tubule osmotically → large diuresis ~ That's mannitol; loop diuretics block NKCC2.
se: Hypokalaemia; Hyponatraemia; Hypomagnesaemia; Hypocalcaemia; Dehydration, postural hypotension, AKI; Raised urate / gout; Ototoxicity (high-dose IV)
sewhy: Blocking NKCC2 loses large amounts of sodium and water (dehydration, postural hypotension, AKI), and, as with thiazides, the extra sodium reaching the collecting duct is swapped for potassium (hypokalaemia); magnesium is lost too. Unlike thiazides they increase calcium loss (hypocalcaemia). They compete with urate for excretion (gout) and act on a similar transporter in the inner ear (ototoxicity at high IV doses, worse with gentamicin).
ci: Hypovolaemia, dehydration {hypovol} :: Further fluid loss → shock and AKI || Fluid shifts into cells → cerebral oedema ~ The danger is further fluid loss: shock and AKI. | BP rises dangerously as the kidneys compensate ~ BP falls further; fluid loss causes shock and AKI. | Causes hyperkalaemia in a dry patient ~ Loops lower K⁺; the risk is further volume loss.
ci: Severe hypokalaemia or hyponatraemia {ue} :: Will worsen the deficit || Will overcorrect the deficit ~ They waste Na⁺ and K⁺, making it worse. | Hides the deficit on blood tests ~ No masking; they deepen the deficit. | Won't work until it's corrected ~ They still work, causing further losses.
ci: Anuria {aki} :: Can't work without urine flow || Precipitates in the tubules and blocks them ~ No crystals; they need tubular flow to reach their target. | Raises potassium in anuric patients ~ Loops lower K⁺; without urine flow they simply can't act. | Toxic metabolites build up and cause seizures ~ Not the reason; with no urine flow they can't reach NKCC2.
cau: With gentamicin {hearing} :: Additive ototoxicity || Additive hepatotoxicity ~ Neither is notably hepatotoxic; both can damage hearing. | Furosemide inactivates gentamicin in the blood ~ No inactivation; both are ototoxic. | Additive hyperkalaemia ~ Loops lower K⁺; the concern is hearing.

## Mineralocorticoid antagonists | spironolactone, eplerenone
use: HFrEF {hf-rx}; Resistant hypertension (K⁺ ≤4.5) {htn-rx}; Ascites in cirrhosis {liver}
how: Block aldosterone receptors in the collecting duct
howx: Block aldosterone synthesis in the adrenal cortex ~ They block the receptor; aldosterone is still made. | Block ENaC channels in the collecting duct ~ ENaC block is amiloride; these block the aldosterone receptor. | Block aldosterone receptors in the thick ascending limb ~ The receptors that matter are in the collecting duct.
se: Hyperkalaemia; Hyponatraemia; ↑ creatinine; Gynaecomastia, breast tenderness (spironolactone); Menstrual irregularity (spironolactone)
sewhy: Blocking aldosterone in the collecting duct keeps potassium and loses sodium (hyperkalaemia, hyponatraemia), and the fluid loss can raise creatinine; the potassium risk is highest with an ACE inhibitor or ARB. Spironolactone also blocks androgen and progesterone receptors (gynaecomastia, menstrual change), which eplerenone mostly avoids.
ci: Hyperkalaemia {ue} :: Blocks the main route for K⁺ excretion || Shifts K⁺ out of cells ~ No shift; blocking aldosterone stops renal K⁺ excretion. | Increases K⁺ absorption from the gut ~ No gut effect; it stops K⁺ being excreted. | Causes rhabdomyolysis, releasing K⁺ ~ Not the mechanism; it blocks renal K⁺ excretion.
ci: Severe renal impairment {ckd} :: Can't excrete K⁺ → dangerous hyperkalaemia || Can't excrete the drug → gynaecomastia ~ Gynaecomastia is a side effect, but the danger in CKD is hyperkalaemia. | Directly nephrotoxic, speeding up CKD ~ Not nephrotoxic; with a low GFR, K⁺ can't be excreted. | Can't excrete Na⁺ → fluid overload ~ They increase Na⁺ excretion; K⁺ retention is the danger.
ci: Addison's disease {adrenal} :: Already aldosterone-deficient || Already cortisol-excess ~ Addison's is a deficiency of cortisol and aldosterone. | Already hypokalaemic ~ Addison's causes high K⁺ because there's no aldosterone. | Already sodium-overloaded ~ Addison's loses Na⁺; there's no aldosterone left to block.

## Nitrates | GTN spray, isosorbide mononitrate
use: Angina {acs-rx}; ACS pain {stemi}; Acute pulmonary oedema (with good BP) {hf}
how: Release NO → ↑ cGMP → venodilation (↓ preload) ± coronary dilation
howx: Release NO → ↓ cGMP → arteriolar constriction (↑ afterload) ~ NO raises cGMP, relaxing mainly veins (↓ preload). | Release NO → ↑ cAMP → arteriolar dilation (↓ afterload) only ~ NO works through cGMP, and nitrates mainly dilate veins. | Release adenosine → coronary dilation (↑ O₂ supply) ~ They donate NO; the main benefit is venodilation lowering preload.
se: Headache; Flushing; Postural hypotension; Dizziness; Tolerance (needs nitrate-free period)
sewhy: Nitrates release NO, which dilates veins and meningeal arteries: postural hypotension, dizziness, flushing and headache. Continuous exposure depletes the pathway, causing tolerance, so a nitrate-free period is needed.
ci: Taking a PDE5 inhibitor (sildenafil, tadalafil) {acs-rx} :: Both raise cGMP → profound hypotension || Both lower cGMP → coronary spasm ~ Both raise cGMP; together they drop BP profoundly. | Sildenafil blocks nitrate metabolism → headache ~ No metabolic interaction; additive cGMP causes hypotension. | Both raise heart rate → angina ~ The danger is profound hypotension.
ci: Hypotension (SBP <90) {shock} :: Further drop in BP || Rebound hypertension ~ They lower BP further. | Methaemoglobinaemia ~ Rare at normal doses; the risk is a further BP drop. | Fluid overload ~ No; venodilation drops BP further.
ci: Severe aortic stenosis or HOCM {aortic} :: Preload drop with fixed outflow → collapse || Afterload rise with fixed outflow → LV failure ~ Nitrates lower preload; with a fixed outflow, output falls. | Faster valve calcification → worse stenosis ~ No effect on calcification; preload drops. | Bradycardia slows filling → collapse ~ The problem is less preload against a fixed outflow.
ci: Right ventricular infarct {stemi} :: RV output depends on preload || RV output depends on afterload ~ The RV needs preload, which nitrates remove. | Nitrates constrict the right coronary artery ~ They dilate coronaries; the issue is the RV's preload dependence. | RV infarcts cause hypertension ~ They tend to cause hypotension; nitrates worsen it.

## Ivabradine
use: HFrEF in sinus rhythm with HR ≥75 {hf-rx}; Angina {acs-rx}
how: Blocks the funny current (If) in the SA node → ↓ heart rate only
howx: Blocks the funny current (If) in the AV node → ↓ AV conduction only ~ If is the SA node's pacemaker current; ivabradine slows the sinus rate only. | Opens K⁺ channels in the SA node → ↓ heart rate only ~ It blocks the If (HCN) current, not K⁺ channels. | Activates muscarinic receptors in the SA node → ↓ heart rate only ~ No muscarinic action; it blocks the If current.
se: Visual phosphenes (bright flashes); Bradycardia; AF
sewhy: Ivabradine blocks HCN channels in the SA node (slowing the heart) and similar channels in the retina, causing transient bright flashes (phosphenes). AF is slightly more common on it, so check the pulse; it stops working if AF develops.
ci: Not in sinus rhythm (e.g. AF) {arrhythmia} :: Acts only on the SA node, so it doesn't work || Speeds the ventricular rate in AF ~ It neither speeds nor slows AF; it only acts on the SA node. | Converts AF to atrial flutter ~ No; it just doesn't work without sinus rhythm. | Raises the stroke risk in AF ~ Not through clotting; it only acts on the SA node.
ci: Sick sinus syndrome, severe bradycardia {heartblock} :: Further slows the rate || Causes rebound tachycardia ~ It slows the rate further. | Blocks AV conduction completely ~ It acts on the SA node, so the rate slows further. | Lowers BP through vasodilation ~ No vasodilation; it slows the sinus rate.
ci: Acute MI or cardiogenic shock {acs} :: Heart rate may be compensating || Contractility may be compensating ~ Ivabradine doesn't affect contractility; slowing a compensating heart rate is the risk. | It extends the infarct by vasoconstriction ~ No vasoconstriction; slowing a compensating rate can drop output. | It's ineffective after an MI ~ It would work; slowing the rate is the danger.

## Digoxin
use: AF rate control (sedentary or with HF) {arrhythmia}; Symptomatic HFrEF {hf-rx}
how: Inhibits Na⁺/K⁺-ATPase → ↑ contractility; ↑ vagal tone slows AV conduction
howx: Stimulates Na⁺/K⁺-ATPase → ↑ contractility; ↓ vagal tone slows AV conduction ~ It inhibits the pump (raising cell Ca²⁺) and increases vagal tone. | Inhibits phosphodiesterase-3 → ↑ cAMP and contractility; speeds AV conduction ~ That's milrinone-type action; digoxin slows the AV node. | Opens L-type Ca²⁺ channels → ↑ contractility and SA node rate ~ Ca²⁺ rises indirectly (through the Na⁺/Ca²⁺ exchanger), and the heart rate slows.
se: Nausea, vomiting, diarrhoea; Yellow-green vision; Confusion; Any arrhythmia (toxicity); Gynaecomastia
sewhy: Digoxin inhibits the Na⁺/K⁺-ATPase and increases vagal tone; in excess this affects the gut (nausea), retina (yellow-green vision), brain (confusion) and makes cardiac cells excitable, causing almost any arrhythmia, worse with hypokalaemia. Its steroid-like structure can act on oestrogen receptors (gynaecomastia).
ci: 2nd/3rd-degree heart block {heartblock} :: Further blocks the AV node || Speeds AV conduction → VT ~ Digoxin slows AV conduction, worsening the block. | Lowers contractility, worsening output ~ Digoxin increases contractility; it further slows the AV node. | Causes coronary vasospasm ~ Not the reason; it slows the AV node further.
ci: WPW / accessory pathway {arrhythmia} :: Blocking the AV node pushes conduction down the accessory pathway → VF || Speeding the AV node lets every atrial impulse through → VF ~ Digoxin slows the AV node; that diverts impulses down the accessory pathway. | Blocking the accessory pathway forces conduction through the AV node → heart block ~ It doesn't block the pathway; it can speed conduction down it. | Raising vagal tone slows the accessory pathway → asystole ~ The pathway isn't slowed; AF impulses rush down it.
cau: Hypokalaemia {ue} :: Low K⁺ increases digoxin binding → toxicity || Low K⁺ reduces digoxin binding, so it stops working ~ Digoxin and K⁺ compete for the pump; low K⁺ means more digoxin binds. | Low K⁺ speeds digoxin's renal clearance → under-dosing ~ No; low K⁺ increases binding and toxicity. | Digoxin lowers K⁺ further → paralysis ~ Toxicity raises K⁺ if anything; low K⁺ makes digoxin more toxic.
cau: Renal impairment {crcl} :: Renally cleared → accumulates || Hepatically cleared → accumulates ~ Digoxin is cleared by the kidneys, so it builds up in CKD. | Nephrotoxic → worsens CKD ~ Not nephrotoxic; it accumulates because it's renally cleared. | Loses its effect as GFR falls ~ It becomes more potent (accumulates), not less.

## Amiodarone
use: VF/pulseless VT arrest (300 mg after 3rd shock) {arrest}; AF and VT rhythm control {arrhythmia}
how: Class III antiarrhythmic: prolongs repolarisation (K⁺ channel block); also β-, Ca²⁺- and Na⁺-blocking effects
howx: Class I antiarrhythmic: blocks Na⁺ channels to slow conduction; no other actions ~ Amiodarone is class III (K⁺ block) with actions of all four classes. | Class II antiarrhythmic: β-blockade only, slowing the AV node ~ β-block is one effect, but its main action is K⁺ channel block (class III). | Class III antiarrhythmic: shortens repolarisation (K⁺ channel opening); also α-blocking effects ~ It prolongs repolarisation by blocking K⁺ channels.
se: Thyroid dysfunction (hypo/hyper); Pulmonary fibrosis; Liver toxicity; Photosensitivity, grey skin; Corneal deposits; Bradycardia; QT prolongation; Many interactions (warfarin, digoxin, simvastatin)
sewhy: Amiodarone is iodine-rich (thyroid dysfunction), highly fat-soluble with a very long half-life, so it accumulates in lungs, liver, skin and cornea (fibrosis, hepatitis, grey skin, deposits). It prolongs repolarisation (long QT), its β- and Ca²⁺-blocking effects slow the heart, and it inhibits the enzymes that clear warfarin, digoxin and simvastatin, raising their levels.
ci: Sinus bradycardia or heart block (not paced) {heartblock} :: Further depresses conduction || Speeds conduction → VT ~ Amiodarone slows conduction further. | Raises K⁺, which blocks conduction ~ No K⁺ effect; it directly depresses the SA and AV nodes. | Causes acute pulmonary fibrosis ~ Fibrosis is a long-term side effect, not the reason here.
ci: Thyroid disease {thyroid} :: Iodine-rich: triggers hypo- or hyperthyroidism || Iodine-deficient: triggers goitre and hypothyroidism ~ Amiodarone is iodine-rich and can cause hypo- or hyperthyroidism. | Blocks TSH release: triggers central hypothyroidism ~ Not through TSH; its iodine load and direct effects disturb the thyroid. | Binds thyroxine in the gut: stops levothyroxine working ~ That's calcium and iron; amiodarone's iodine content disrupts the thyroid.
ci: Other QT-prolonging drugs {arrhythmia} :: Torsades de pointes || Complete heart block ~ QT prolongation leads to torsades. | Atrial flutter ~ Torsades (polymorphic VT) is the QT risk. | Supraventricular tachycardia ~ Torsades is the danger.
cau: Warfarin, digoxin, simvastatin {interactions} :: Enzyme inhibition raises their levels || Enzyme induction lowers their levels ~ Amiodarone inhibits enzymes (and P-gp), raising levels. | Protein-binding displacement lowers their levels ~ The main effect is raised levels from enzyme inhibition. | Reduced absorption makes them ineffective ~ Levels rise, risking bleeding, digoxin toxicity and myopathy.

## Statins | atorvastatin, simvastatin
use: Secondary prevention (atorvastatin 80 mg) {lipids}; Primary prevention if QRISK3 ≥10% {lipids}; Diabetes CV risk {t2dm-mgmt}
how: Inhibit HMG-CoA reductase → ↑ hepatic LDL receptors → ↓ LDL
howx: Inhibit HMG-CoA reductase → ↓ hepatic LDL receptors → ↑ HDL only ~ Less liver cholesterol raises LDL receptors, which clear LDL from the blood. | Block cholesterol absorption in the gut → ↓ LDL ~ That's ezetimibe; statins block cholesterol synthesis in the liver. | Inhibit lipoprotein lipase → ↓ triglycerides and LDL ~ Lipoprotein lipase breaks down triglycerides; statins inhibit HMG-CoA reductase.
se: Myalgia; Myopathy, rarely rhabdomyolysis; Raised ALT; GI upset; Small ↑ diabetes risk
sewhy: Statins reduce cholesterol synthesis in muscle as well as liver, depleting molecules like coenzyme Q10 and causing myalgia and, rarely, rhabdomyolysis (more with CYP3A4 inhibitors such as clarithromycin). Liver enzymes may rise slightly, GI upset is common, and they slightly raise diabetes risk, which the cardiovascular benefit far outweighs.
ci: Pregnancy, breastfeeding {pregnancy} :: Cholesterol is needed for fetal development; stop 3 months before conception || They cause gestational diabetes; stop at conception ~ The concern is fetal development; stop 3 months before trying to conceive. | They cause a rebound rise in maternal LDL; stop after the first trimester ~ Stop before conception: the fetus needs cholesterol synthesis. | They pass into milk and cause neonatal myopathy; stop at delivery ~ They're avoided in both; the reason is the fetus's need for cholesterol.
ci: Active liver disease {liver} :: Hepatotoxic || Nephrotoxic ~ The concern is the liver. | Causes hypoglycaemia ~ No; statins can raise transaminases (hepatotoxic). | Raises ammonia ~ Not the reason; they're hepatotoxic.
ci: With clarithromycin (simvastatin) {interactions} :: CYP3A4 inhibition → statin build-up → rhabdomyolysis || CYP3A4 induction → statin loss → raised cholesterol ~ Clarithromycin inhibits CYP3A4, raising simvastatin levels. | Protein-binding displacement → liver failure ~ It's CYP3A4 inhibition causing statin build-up and myopathy. | Statins block clarithromycin absorption → treatment failure ~ No absorption effect; the statin builds up.

## Alpha-blockers | doxazosin
use: Hypertension step 4 {htn-rx}; BPH symptoms {retention}
how: Block α1 receptors → arteriolar dilation and prostate smooth-muscle relaxation
howx: Block α2 receptors → ↓ noradrenaline release and prostate shrinkage ~ They block α1; prostate shrinkage is what 5α-reductase inhibitors do. | Stimulate α1 receptors → arteriolar constriction and bladder neck closure ~ They block α1, relaxing arterioles and prostate smooth muscle. | Block β2 receptors → venous dilation and bladder relaxation ~ The target is the α1 receptor.
se: First-dose and postural hypotension; Dizziness; Headache; Ankle oedema; Nasal congestion; Floppy iris syndrome
sewhy: Doxazosin blocks α1 receptors in blood vessels as well as the prostate, so BP falls on standing, especially after the first dose (start low, at bedtime), and vasodilation causes dizziness, headache, nasal congestion and ankle oedema. Like tamsulosin it relaxes the iris dilator (floppy iris during cataract surgery); because it isn't prostate-selective it lowers BP more than tamsulosin and affects ejaculation less.
ci: History of postural hypotension or micturition syncope {syncope} :: Worsens the BP drop on standing || Causes urinary retention on standing ~ They relieve retention; the issue is the postural BP drop. | Slows the heart on standing ~ They don't slow the heart; BP drops on standing. | Raises BP on standing ~ They lower BP, worsening postural drops.

# haem | Blood thinners, clotting & anaemia

## Aspirin
use: ACS (300 mg load) {stemi}; Secondary prevention {postmi}; Stroke/TIA {stroke}; Pre-eclampsia prevention (from 12 weeks) {preeclampsia}
how: Irreversibly inhibits COX-1 → ↓ platelet thromboxane A₂ for the platelet's lifespan
howx: Reversibly inhibits COX-2 → ↓ platelet thromboxane A₂ for a few hours ~ Aspirin irreversibly acetylates COX-1, so the effect lasts the platelet's 7–10-day life. | Irreversibly inhibits COX-1 → ↑ endothelial prostacyclin for the vessel's lifespan ~ The antiplatelet effect comes from less thromboxane A₂, not more prostacyclin. | Blocks platelet glycoprotein IIb/IIIa receptors → ↓ fibrinogen cross-linking ~ That's abciximab-type action; aspirin blocks thromboxane synthesis.
se: Dyspepsia; GI ulcers and bleeding; Bruising; Bronchospasm (aspirin-sensitive asthma); Reye's syndrome (under 16s); Tinnitus (high dose)
sewhy: Aspirin blocks COX-1, reducing stomach-protecting prostaglandins (dyspepsia, ulcers) and platelet thromboxane for the platelet's whole life (bleeding, bruising). Like other NSAIDs it shunts arachidonic acid towards leukotrienes (bronchospasm in sensitive asthmatics), but at antiplatelet doses it rarely causes their kidney and BP effects. In children it can cause Reye's syndrome (liver failure and encephalopathy), and high (salicylate-toxic) doses cause tinnitus.
ci: Children under 16 {child} :: Reye's syndrome (acute liver failure and encephalopathy) || Kawasaki disease (coronary aneurysms and fever) ~ Aspirin is actually used to treat Kawasaki disease; the under-16 risk is Reye's syndrome. | Early growth plate closure (short stature and joint pain) ~ No effect on growth plates; the risk is Reye's syndrome. | Stevens–Johnson syndrome (skin and mucosal sloughing) ~ Not the classic risk; it's avoided because of Reye's syndrome.
ci: Active peptic ulcer or GI bleeding {pud} :: Removes protective prostaglandins and impairs clotting || Raises gastric acid by stimulating H₂ receptors ~ It doesn't act on H₂ receptors; it removes protective prostaglandins and impairs platelets. | Kills protective gut bacteria and impairs clotting ~ No antibacterial effect; losing prostaglandins weakens mucosal defence. | Increases gastrin release and portal pressure ~ Neither: it strips prostaglandin protection and stops platelets plugging the bleed.
ci: Haemophilia or other bleeding disorders {bleeding} :: Adds a platelet defect to a clotting defect || Destroys the factor VIII already present ~ It doesn't affect factor VIII; it adds a platelet defect. | Triggers inhibitor antibodies against clotting factors ~ Inhibitors come from factor replacement; aspirin adds a platelet defect. | Speeds fibrinolysis of fresh clots ~ Not fibrinolysis; it stops platelets aggregating.
ci: Aspirin-sensitive asthma {asthma} :: COX block diverts arachidonic acid to leukotrienes → bronchospasm || COX block raises airway thromboxane → bronchospasm ~ Thromboxane falls; arachidonic acid is shunted to leukotrienes. | Salicylate triggers IgE-mediated mast-cell degranulation → bronchospasm ~ It isn't IgE-mediated; it's the leukotriene shunt. | COX block lowers airway cAMP, blunting β2 agonists → bronchospasm ~ Not the mechanism; leukotrienes rise when COX is blocked.

## P2Y12 inhibitors | clopidogrel, ticagrelor, prasugrel
use: ACS, as DAPT with aspirin for 12 months {postmi}; After stents {acs-rx}; Stroke/TIA and PAD (clopidogrel) {pad}
how: Block the platelet ADP (P2Y12) receptor → ↓ platelet aggregation
howx: Block the platelet thrombin (PAR-1) receptor → ↓ platelet aggregation ~ That's vorapaxar; clopidogrel and ticagrelor block the ADP (P2Y12) receptor. | Stimulate the platelet ADP receptor → exhaust platelet granules ~ They block the receptor, so ADP can't activate platelets. | Block von Willebrand factor binding → ↓ platelet adhesion ~ Not vWF; they block ADP-driven aggregation.
se: Bleeding and bruising; Dyspnoea and bradycardia (ticagrelor); GI upset; Rash
sewhy: Blocking platelet ADP receptors prevents aggregation, so bleeding and bruising are the main risks; ticagrelor also raises adenosine, causing breathlessness and bradycardia. GI upset and rash are less common.
ci: Active bleeding {bleeding} :: Stops platelets plugging the bleed || Dissolves the clot already formed ~ That's thrombolysis; P2Y12 blockers stop platelets plugging the bleed. | Lowers clotting factor levels ~ No effect on clotting factors; platelets can't aggregate. | Causes thrombocytopenia ~ Platelet numbers are normal; they just can't aggregate.
ci: Previous stroke or TIA (prasugrel) {stroke} :: Higher intracranial bleeding risk || Higher risk of another ischaemic stroke ~ The trial showed net harm from intracranial bleeding. | Poor absorption after a stroke ~ Absorption isn't the issue; brain bleeds are. | Interacts with the statins given after stroke ~ No such interaction; the concern is intracranial bleeding.
ci: Previous intracranial haemorrhage (ticagrelor, prasugrel) {ich} :: Rebleeding risk || Seizure risk ~ The concern is the brain bleeding again. | Cerebral vasospasm ~ Not vasospasm; rebleeding. | Hydrocephalus ~ The risk is rebleeding.
cau: With omeprazole (clopidogrel) {interactions} :: CYP2C19 inhibition stops clopidogrel being activated || CYP2C19 induction makes clopidogrel toxic ~ Omeprazole inhibits CYP2C19, so less active drug forms. | Raised gastric pH stops clopidogrel dissolving ~ Not about pH; clopidogrel is a prodrug that needs CYP2C19. | Omeprazole displaces clopidogrel from albumin ~ Not displacement; it blocks activation.

## Warfarin
use: AF stroke prevention {anticoag}; DVT/PE {pe}; Mechanical heart valves {aortic}; Antiphospholipid syndrome {bleeding}
how: Blocks vitamin K epoxide reductase → ↓ factors II, VII, IX, X (and proteins C, S)
howx: Blocks vitamin K absorption in the gut → ↓ factors II, VII, IX, X ~ Absorption is fine; it blocks vitamin K recycling (VKORC1). | Activates vitamin K epoxide reductase → ↓ factors V, VIII, XI, XII ~ It blocks VKOR, lowering factors II, VII, IX and X. | Blocks vitamin K epoxide reductase → ↓ fibrinogen and platelet production ~ It lowers the vitamin K-dependent factors (II, VII, IX, X), not fibrinogen or platelets.
se: Bleeding; Skin necrosis (early, protein C drop); Teratogenic; Many drug and food interactions
sewhy: Warfarin blocks vitamin K recycling, reducing clotting factors II, VII, IX and X (bleeding). Protein C falls first, so clotting can briefly increase (skin necrosis). It crosses the placenta (embryopathy and fetal bleeding), and anything changing CYP2C9 activity or vitamin K intake shifts the INR, which is why it needs INR monitoring.
ci: Pregnancy {pregnancy} :: Teratogenic (nasal hypoplasia, bone stippling) and causes fetal bleeding; use LMWH || Teratogenic (limb shortening, ear defects); switch to a DOAC ~ Warfarin embryopathy is nasal hypoplasia and stippled bones, and DOACs are avoided too: use LMWH. | Not teratogenic, but causes maternal haemorrhage at delivery; switch at 36 weeks ~ It is teratogenic and causes fetal bleeding; switch to LMWH. | Raises maternal BP → pre-eclampsia; switch to labetalol ~ Not about BP; warfarin is teratogenic and causes fetal bleeding.
ci: Active bleeding, recent haemorrhagic stroke {ich} :: Prevents clot formation at the bleed || Dissolves the clot that's stopping the bleed ~ That's thrombolysis; warfarin stops new clot forming. | Raises BP, extending the bleed ~ No BP effect; it stops clots forming at the bleed. | Destroys platelets at the bleeding site ~ Platelets are untouched; clotting factors fall.
ci: Severe liver disease {liver} :: Already low clotting factors; INR unpredictable || Already high clotting factors; INR falsely low ~ Liver disease lowers clotting factors, so warfarin's effect is unpredictable. | Warfarin is hepatotoxic; INR rises from liver damage ~ Not hepatotoxic; the liver already makes too few clotting factors. | Bile salts are lacking, so warfarin isn't absorbed ~ Absorption isn't the issue; clotting factors are already low.
cau: Frequent falls, poor adherence {elderly} :: Head injury bleeds; unstable INR || Hip fractures from bone thinning; unstable INR ~ The concern with falls is bleeding inside the head. | Warfarin causes the drowsiness behind the falls; INR too low ~ Warfarin doesn't cause drowsiness; falls risk head bleeds. | Postural hypotension; INR drops after each fall ~ Warfarin doesn't affect BP; falls risk head bleeds and missed doses destabilise the INR.

## DOACs | apixaban, rivaroxaban, edoxaban, dabigatran
use: AF stroke prevention {anticoag}; DVT/PE treatment {pe}
how: Directly inhibit factor Xa (apixaban, rivaroxaban, edoxaban) or thrombin (dabigatran)
howx: Directly inhibit factor VIIa (apixaban, rivaroxaban, edoxaban) or fibrinogen (dabigatran) ~ The xabans inhibit factor Xa; dabigatran inhibits thrombin. | Directly inhibit thrombin (apixaban, rivaroxaban, edoxaban) or factor Xa (dabigatran) ~ It's the other way round: the xabans block Xa, dabigatran blocks thrombin. | Directly block platelet factor Xa receptors (all DOACs), stopping aggregation ~ They're anticoagulants acting on clotting factors, not platelets.
se: Bleeding; Anaemia (from bleeding); Dyspepsia (dabigatran)
sewhy: DOACs directly block factor Xa or thrombin, so bleeding (and anaemia from slow bleeding) is the main risk; dabigatran capsules contain tartaric acid, which causes dyspepsia.
ci: Mechanical heart valve {aortic} :: Less effective than warfarin → valve thrombosis || More effective than warfarin → bleeding into the valve ring ~ They were less effective, with more valve thrombosis (and bleeding). | Bind to the valve metal and leach it into the blood ~ No; trials showed valve thrombosis on DOACs. | Cause haemolysis around the valve ~ Not the issue; they don't prevent valve thrombosis well enough.
ci: Moderate–severe mitral stenosis with AF {mitral} :: Not studied; warfarin preferred || Worsen the stenosis; warfarin preferred ~ No effect on the valve; these patients weren't studied, so warfarin is used. | Cause valve calcification; aspirin preferred ~ No; they simply weren't studied in this group. | Speed up atrial clot formation; heparin preferred ~ They weren't studied in mitral stenosis, so warfarin is used.
ci: Antiphospholipid syndrome (especially triple positive) {bleeding} :: More arterial clots than with warfarin || More bleeding than with warfarin ~ The trials stopped because of more arterial clots (especially strokes). | Antibodies neutralise DOACs completely ~ Not neutralised; they're simply less protective than warfarin. | They falsely prolong the INR, so dosing fails ~ DOACs aren't monitored by INR; they caused more arterial clots.
ci: Severe renal impairment (CrCl <15; <30 for dabigatran) {crcl} :: Renally cleared → accumulation and bleeding || Nephrotoxic → worsening renal failure ~ Not nephrotoxic; they build up and cause bleeding. | Dialysed out, so they stop working ~ The concern is accumulation and bleeding. | Hepatically cleared, so levels drop ~ They're partly renally cleared, so they accumulate.
ci: Pregnancy, breastfeeding {pregnancy} :: Cross the placenta; no safety data || Proven to cause limb defects ~ No proven pattern; they cross the placenta and lack safety data, so LMWH is used. | Don't cross the placenta, but cause maternal bleeding ~ They do cross the placenta. | Speed up labour ~ Not the reason; they cross the placenta and there's no safety data.
ci: Active bleeding {bleeding} :: Prevents clot formation at the bleed || Dissolves clots that have already formed ~ That's thrombolysis; DOACs stop new clot forming. | Damages platelets at the bleed ~ Platelets are spared; clotting factors are inhibited. | Raises BP, extending the bleed ~ No BP effect; it stops clots forming.

## Heparins | enoxaparin (LMWH), unfractionated heparin
use: VTE prophylaxis and treatment {vte}; ACS/PCI {acs-rx}; VTE in pregnancy {pregnancy}
how: Boost antithrombin: LMWH mainly against Xa; UFH against Xa and thrombin
howx: Boost antithrombin: UFH mainly against Xa; LMWH against Xa and thrombin ~ It's the reverse: long UFH chains bridge thrombin; LMWH acts mainly on Xa. | Bind vitamin K: LMWH lowers Xa synthesis; UFH lowers thrombin synthesis ~ They act at once through antithrombin, not on factor synthesis. | Activate plasminogen: LMWH dissolves fresh clot; UFH dissolves old clot ~ They stop clot growing; dissolving clot is thrombolysis.
se: Bleeding; Heparin-induced thrombocytopenia (HIT); Hyperkalaemia; Osteoporosis (long term)
sewhy: Heparin boosts antithrombin (bleeding); in HIT, antibodies against heparin–PF4 activate platelets, causing low platelets and clots. Heparin suppresses aldosterone (high potassium), and long-term use thins bone.
ci: Active bleeding, bleeding disorders {bleeding} :: Prevents haemostasis || Causes vessel wall necrosis ~ No; it stops clotting (haemostasis). | Raises the platelet count dangerously ~ It can lower platelets (HIT); the issue is impaired haemostasis. | Triggers fibrinolysis ~ Not fibrinolysis; it blocks clot formation.
ci: Previous heparin-induced thrombocytopenia {bleeding} :: Antibodies to heparin–PF4 cause clots and low platelets || Antibodies to heparin–albumin cause bleeding and high platelets ~ HIT antibodies target heparin–PF4 and cause clots with low platelets. | Heparin directly destroys platelets in the spleen ~ It's antibody-driven platelet activation (clots), not splenic destruction. | Antithrombin gets used up, causing bleeding ~ HIT causes clots, through heparin–PF4 antibodies.
ci: Recent intracranial haemorrhage {ich} :: Rebleeding || Cerebral vasospasm ~ The risk is rebleeding. | Seizures ~ The concern is rebleeding. | Brain oedema ~ The risk is rebleeding.
cau: Severe renal impairment (LMWH) {crcl} :: LMWH accumulates; use UFH or reduce dose || LMWH is nephrotoxic; use warfarin instead ~ It isn't nephrotoxic; it accumulates, so use UFH or reduce the dose. | LMWH stops working; double the dose ~ It accumulates, so the dose must come down. | UFH accumulates; use LMWH instead ~ UFH is the safer one in renal failure; LMWH accumulates.

## Thrombolytics | alteplase, tenecteplase
use: Ischaemic stroke within 4.5 h {thrombolysis}; STEMI when PCI unavailable {stemi}; Massive PE with shock {pe}
how: Convert plasminogen to plasmin → breaks down fibrin clot
howx: Convert plasmin to plasminogen → breaks down platelet plugs ~ They convert plasminogen to plasmin, which digests fibrin. | Activate factor XIII → loosens fibrin cross-links ~ Factor XIII cross-links fibrin; thrombolytics make plasmin to digest it. | Convert fibrinogen to fibrin → seals the vessel ~ That's thrombin's job; thrombolytics dissolve fibrin.
se: Bleeding (including intracranial); Angioedema (alteplase); Hypotension; Reperfusion arrhythmias
sewhy: Thrombolytics activate plasmin, which breaks down all clots including protective ones, so bleeding (including intracranial) is the major risk. Alteplase also raises bradykinin (angioedema, more with ACE inhibitors) and can lower BP during the infusion, and suddenly reopening a coronary artery causes reperfusion arrhythmias.
ci: Previous intracranial haemorrhage {ich} :: High risk of a new brain bleed || High risk of a new ischaemic stroke ~ Thrombolysis risks bleeding, not new ischaemia. | Scar tissue stops the drug reaching the clot ~ Not the reason; a new brain bleed is likely. | Seizures from the old haemorrhage ~ The danger is a new bleed.
ci: Ischaemic stroke in last 3 months (for MI), brain tumour or AVM {ich} :: Fragile vessels bleed || The tumour absorbs the drug ~ Not the reason; fragile vessels bleed. | The drug raises intracranial pressure ~ The concern is bleeding from fragile vessels. | Old infarcts calcify and embolise ~ No; fragile vessels bleed.
ci: Active internal bleeding, recent major surgery or trauma {bleeding} :: Dissolves the clots stopping the bleeding || Stops new platelets forming ~ It doesn't affect platelet production; it dissolves existing clots. | Raises BP at the bleeding site ~ No BP effect; it breaks down the clots sealing wounds. | Stops wounds healing by blocking collagen ~ Not collagen; it dissolves the clots that stop bleeding.
ci: Suspected aortic dissection {acs} :: Catastrophic bleeding into the dissection || Dissolves the intimal flap into an embolus ~ The flap isn't clot; bleeding into the dissection is the danger. | Raises BP, extending the tear ~ No BP effect; it causes catastrophic bleeding. | Clots the false lumen, blocking branch arteries ~ It dissolves clot; bleeding into the dissection is the risk.
ci: Uncontrolled hypertension (>185/110 in stroke) {thrombolysis} :: ↑ haemorrhagic transformation || ↑ clot propagation ~ High BP raises the risk of bleeding into the infarct. | ↓ alteplase reaching the clot ~ Not the reason; bleeding risk rises. | ↑ cerebral vasospasm ~ The risk is haemorrhagic transformation.

## Tranexamic acid
use: Trauma haemorrhage (within 3 h) {bleeding}; Heavy menstrual bleeding {hmb}; Postpartum haemorrhage {labour}; Haemoptysis {pe}
how: Antifibrinolytic: blocks plasminogen binding to fibrin
howx: Procoagulant: activates factor X and thrombin ~ TXA doesn't make more clot; it stops clot being broken down. | Antifibrinolytic: converts plasmin back to plasminogen ~ It blocks plasminogen's lysine-binding sites on fibrin. | Platelet activator: releases ADP from platelets ~ No platelet effect; it's an antifibrinolytic.
se: Nausea, diarrhoea; Thrombosis (rare); Seizures at high dose
sewhy: Tranexamic acid stops clot breakdown, so in rare cases it can promote thrombosis; it irritates the gut and can lower the seizure threshold at high doses.
ci: Active VTE or arterial thrombosis {vte} :: Stops the body breaking clots down → propagation || Dissolves the clot into an embolus ~ TXA does the opposite: it stops clots being broken down. | Raises the platelet count → new clots ~ No platelet effect; it blocks fibrinolysis. | Turns the clot into an infected thrombus ~ No; it stops fibrinolysis, so the clot grows.
cau: History of seizures {epilepsy} :: High doses can trigger seizures || Interacts with all antiepileptics ~ Not an interaction; high doses themselves can cause seizures. | Causes hyponatraemia that triggers seizures ~ Not through sodium; TXA itself can provoke seizures. | Clots cerebral veins, triggering seizures ~ The effect is direct, at high doses.
cau: Severe renal impairment {ckd} :: Renally excreted || Hepatically cleared ~ TXA is renally excreted, so reduce the dose. | Nephrotoxic ~ Not nephrotoxic; it's renally excreted. | Forms kidney stones ~ No; it accumulates because it's renally excreted.

## Oral iron | ferrous sulfate, ferrous fumarate
use: Iron-deficiency anaemia {anaemia}; Anaemia in pregnancy {preeclampsia}
how: Replaces iron for haemoglobin synthesis
howx: Stimulates erythropoietin release from the kidney ~ Iron is raw material for haemoglobin; it doesn't raise EPO. | Replaces iron for DNA synthesis in red cell precursors ~ Iron goes into haem; DNA synthesis needs B12 and folate. | Binds hepcidin to release stored iron ~ It simply replaces iron; hepcidin actually blocks absorption.
se: Nausea, epigastric pain; Constipation or diarrhoea; Black stools
sewhy: Unabsorbed iron irritates the gut (nausea, pain, changed bowel habit) and turns stools black.
ci: Iron overload / haemochromatosis {genetics} :: Adds to toxic iron deposits (liver, heart, pancreas) || Blocks HFE gene repair, worsening the mutation ~ Iron doesn't affect genes; it adds to toxic deposits. | Triggers haemolysis of overloaded red cells ~ Not haemolysis; extra iron deposits in organs. | Adds to toxic copper deposits (liver, brain, cornea) ~ Copper overload is Wilson's disease; haemochromatosis is iron.
ci: Anaemia not caused by iron deficiency (e.g. thalassaemia trait) {anaemia-type} :: Won't help and risks overload || Turns thalassaemia trait into sickle cell disease ~ Impossible; it won't help and may overload. | Causes haemolysis in thalassaemia ~ Not haemolysis; it adds iron that isn't needed. | Speeds red cell production too much ~ It won't help non-iron anaemia; overload is the risk.
cau: With tetracyclines, levothyroxine, quinolones {interactions} :: Chelation: separate doses by 2 h || Enzyme induction: double their doses ~ Iron binds them in the gut (chelation); separate the doses. | Iron toxicity: halve the iron dose ~ Not toxicity; they bind each other in the gut. | Hepatotoxicity: monitor liver tests ~ Not liver toxicity; they bind each other in the gut.

## Folic acid
use: Folate deficiency {anaemia}; Pre-conception (400 μg; 5 mg if high risk) {pregnancy}; With methotrexate {ra}
how: Replaces folate for DNA synthesis in dividing cells
howx: Replaces folate for myelin synthesis in nerves ~ Myelin depends on B12; folate supports DNA synthesis. | Stimulates erythropoietin to boost red cell production ~ It's a building block for DNA, not an EPO stimulant. | Replaces folate for haem synthesis in red cells ~ Haem needs iron; folate is for DNA synthesis.
se: Rare (GI upset)
sewhy: Folic acid is a water-soluble vitamin with very few side effects; the main caution is that it can mask B12 deficiency.
ci: Untreated vitamin B12 deficiency {scd} :: Corrects the anaemia while nerve damage (subacute combined degeneration) progresses || Worsens the anaemia while protecting the nerves ~ The reverse: it corrects the anaemia while nerve damage progresses. | Triggers an allergic reaction to intrinsic factor antibodies ~ Not allergy; it masks B12 deficiency while the nerves degenerate. | Blocks B12 absorption in the terminal ileum, causing pernicious anaemia ~ It doesn't block absorption; it hides the anaemia while nerves suffer.

# resp | Respiratory & smoking

## Short-acting β2 agonists | salbutamol, terbutaline
use: Asthma reliever {asthma-rx}; COPD {copd-rx}; Acute asthma (nebulised) {asthma-acute}; Hyperkalaemia (nebulised) {ue}
how: β2 agonist → ↑ cAMP → bronchial smooth-muscle relaxation
howx: β2 antagonist → ↓ cAMP → bronchial smooth-muscle relaxation ~ It's an agonist; raised cAMP relaxes the muscle. | β1 agonist → ↑ cAMP → bronchial smooth-muscle relaxation ~ Airway relaxation is through β2; β1 drives the heart. | Mast-cell stabiliser → ↓ histamine → bronchial smooth-muscle relaxation ~ That's cromoglicate; salbutamol relaxes muscle directly through β2.
se: Tremor; Tachycardia, palpitations; Hypokalaemia; Headache; Muscle cramps; Lactic acidosis (high-dose nebulised or IV)
sewhy: Absorbed drug stimulates β2 receptors outside the lungs: skeletal muscle (tremor, cramps), heart (tachycardia, palpitations, partly via β1 receptors and as a reflex to vasodilation), blood vessels (headache) and the Na⁺/K⁺-ATPase, driving potassium into cells (hypokalaemia). High nebulised or IV doses speed up glycolysis, raising lactate.
cau: Tachyarrhythmias {arrhythmia} :: Direct β stimulation of the heart || Vagal stimulation of the AV node ~ Vagal effects slow the heart; salbutamol stimulates β receptors. | Coronary vasoconstriction ~ It doesn't constrict coronaries; it stimulates cardiac β receptors. | QT shortening ~ Not the mechanism; direct β stimulation speeds the heart.
cau: Hypokalaemia {ue} :: Drives K⁺ into cells || Increases urinary K⁺ loss ~ The fall is a shift into cells (Na⁺/K⁺-ATPase), not renal loss. | Blocks K⁺ absorption from the gut ~ No; it shifts K⁺ into cells. | Drives K⁺ out of cells ~ The opposite: it drives K⁺ in (which is why it treats hyperkalaemia).
cau: Hyperthyroidism {thyroid} :: Adds to sympathetic overactivity || Raises thyroxine production ~ It doesn't affect the thyroid; it adds to sympathetic effects. | Blocks carbimazole absorption ~ No interaction; it adds sympathetic stimulation. | Causes thyroid eye disease ~ No; it worsens tremor and tachycardia.

## Long-acting β2 agonists | salmeterol, formoterol
use: Asthma with ICS (incl. MART/AIR) {asthma-rx}; COPD (with LAMA) {copd-rx}
how: Long-acting β2 agonism (12 h); formoterol also works fast
howx: Long-acting β2 antagonism (12 h); salmeterol also works fast ~ LABAs are agonists, and formoterol is the fast one. | Long-acting β2 agonism (24 h); salmeterol also works fast ~ About 12 h, and salmeterol is slow; formoterol is fast. | Long-acting anti-inflammatory (12 h); formoterol also reduces eosinophils ~ LABAs relax smooth muscle; they don't treat inflammation (hence the ICS).
se: Tremor; Tachycardia, palpitations; Hypokalaemia; Headache; Muscle cramps; More severe attacks and deaths if used without an ICS in asthma
sewhy: LABAs stimulate the same β2 receptors as SABAs for longer, so they share the SABA side effects: tremor, cramps, tachycardia and palpitations, headache and low potassium (usually milder at inhaled doses). Lactic acidosis is a high-dose nebulised or IV salbutamol problem, not a LABA one. In asthma a LABA alone relieves symptoms while inflammation worsens, increasing severe attacks and deaths, so it's always given with an inhaled steroid.
ci: Asthma without an inhaled steroid {asthma-rx} :: LABA alone masks worsening inflammation → ↑ asthma deaths || LABA alone causes tachyphylaxis → no bronchodilation ~ The danger is masking inflammation, which raised deaths. | LABA alone thickens airway mucus → plugging ~ No; it masks worsening inflammation. | LABA alone triggers eosinophilia → ↑ exacerbations ~ LABAs don't cause eosinophilia; they hide worsening inflammation.

## Inhaled corticosteroids | beclometasone, budesonide, fluticasone
use: Asthma preventer {asthma-rx}; COPD with exacerbations or eosinophils {copd-rx}
how: Anti-inflammatory gene effects in airway: ↓ cytokines and eosinophils
howx: Antihistamine effects in airway: block H1 receptors on smooth muscle ~ Not H1 block; they switch off inflammatory gene expression. | Anti-inflammatory gene effects in airway: ↑ cytokines and eosinophils ~ They reduce cytokines and eosinophils. | Leukotriene synthesis block in airway: inhibit 5-lipoxygenase ~ That's zileuton; ICS act through glucocorticoid receptors on genes.
se: Oral thrush; Hoarse voice; Pneumonia (COPD); Adrenal suppression, growth slowing, bone loss (high dose)
sewhy: Steroid deposited in the mouth and throat suppresses local immunity (thrush) and affects the vocal cords (hoarseness); absorbed steroid at high doses suppresses the adrenals, growth and bone, and in COPD it impairs lung defence (pneumonia).
cau: Untreated TB {tb} :: Local immunosuppression || Lowers TB drug levels ~ No interaction; local immune suppression is the concern. | Causes lung fibrosis ~ Not the concern; they suppress local immunity. | Masks a positive Mantoux test ~ Not the reason; they suppress local airway immunity.
cau: COPD with recurrent pneumonia {copd} :: ICS increases pneumonia risk || ICS reduces antibiotic penetration ~ No; ICS themselves raise pneumonia risk. | ICS causes bronchiectasis ~ No; they raise pneumonia risk. | ICS masks fever in pneumonia ~ Not the concern; ICS increase pneumonia risk.

## Inhaled antimuscarinics | tiotropium (LAMA), ipratropium (SAMA)
use: COPD {copd-rx}; Asthma add-on and acute severe asthma {asthma-acute}
how: Block M3 receptors → ↓ bronchoconstriction and mucus
howx: Stimulate M3 receptors → ↓ bronchoconstriction and mucus ~ They block M3; acetylcholine normally constricts airways. | Block M2 receptors → ↑ acetylcholine release and mucus clearance ~ M2 block would raise ACh release; they target M3. | Block nicotinic receptors → ↓ bronchoconstriction and mucus ~ The receptors are muscarinic (M3).
se: Dry mouth; Urinary retention; Constipation; Blurred vision; Acute angle-closure (nebuliser mist in the eye)
sewhy: Some absorbed drug blocks muscarinic receptors elsewhere: salivary glands (dry mouth), bladder (retention), gut (constipation) and eyes (blurred vision, and angle closure if nebuliser mist reaches the eye). They hardly enter the brain, so unlike oxybutynin they rarely cause confusion.
ci: Angle-closure glaucoma {glaucoma} :: Pupil dilation blocks the drainage angle (nebuliser mist) || Pupil constriction blocks the drainage angle (nebuliser mist) ~ Antimuscarinics dilate the pupil; the iris crowds the angle. | Raised aqueous production floods the eye ~ Not production; the dilated iris blocks drainage. | Dry eyes scar the trabecular meshwork ~ No; pupil dilation closes the angle.
ci: Urinary retention, bladder outflow obstruction {retention} :: Weakens detrusor contraction || Constricts the prostate ~ No; it weakens detrusor contraction. | Increases urine production ~ Not diuresis; the detrusor contracts less. | Causes bladder spasm ~ The opposite: detrusor contraction weakens.

## Montelukast
use: Asthma add-on {asthma-rx}; Exercise-induced asthma {asthma}; Preschool wheeze {wheeze-child}
how: Blocks leukotriene (CysLT1) receptors
howx: Blocks leukotriene synthesis (5-lipoxygenase) ~ That's zileuton; montelukast blocks the CysLT1 receptor. | Blocks histamine (H1) receptors ~ It blocks leukotriene receptors. | Stimulates leukotriene (CysLT1) receptors ~ It's an antagonist.
se: Headache; Abdominal pain; Nightmares, agitation, depression, suicidal thoughts
sewhy: Blocking leukotriene receptors is generally well tolerated: headache and abdominal pain are the common minor effects. It can also cause neuropsychiatric effects (nightmares, agitation, depression, suicidal thoughts), which carry an MHRA warning.
cau: Depression or previous neuropsychiatric reactions {depression} :: MHRA warning on mood and behaviour changes || MHRA warning on liver failure ~ The warning is neuropsychiatric (mood, sleep, behaviour). | Interacts with SSRIs ~ No interaction; montelukast itself can alter mood. | MHRA warning on weight gain and diabetes ~ The warning is about mood and behaviour.

## Theophylline | aminophylline (IV)
use: COPD/asthma add-on {copd-rx}; Severe acute asthma (IV, senior) {asthma-acute}
how: Phosphodiesterase inhibition and adenosine antagonism
howx: Phosphodiesterase activation and adenosine agonism ~ It inhibits PDE (↑ cAMP) and blocks adenosine. | Histamine (H1) antagonism and mast-cell stabilisation ~ Not an antihistamine; it inhibits phosphodiesterase and blocks adenosine. | Carbonic anhydrase inhibition and respiratory stimulation ~ It inhibits phosphodiesterase and blocks adenosine.
se: Nausea, vomiting; Tachycardia, arrhythmias; Seizures; Hypokalaemia; Insomnia; Narrow therapeutic index (many interactions)
sewhy: Theophylline inhibits phosphodiesterase and blocks adenosine, stimulating the gut (nausea), heart (tachycardia, arrhythmias) and brain (insomnia, seizures), and like β2 agonists it drives potassium into cells. The safe range is narrow: CYP1A2 inhibitors (clarithromycin, ciprofloxacin) or stopping smoking raise levels quickly.
cau: Epilepsy {epilepsy} :: Lowers the seizure threshold || Raises the seizure threshold ~ It lowers it (adenosine is a natural anticonvulsant). | Speeds up antiepileptic metabolism ~ Not the issue; it lowers the seizure threshold. | Causes hyponatraemia ~ Not through sodium; it lowers the seizure threshold.
cau: Arrhythmias {arrhythmia} :: Pro-arrhythmic || Bradycardic ~ It speeds the heart and is pro-arrhythmic. | Negatively inotropic ~ It's pro-arrhythmic (tachyarrhythmias). | QT-shortening ~ Not the issue; it's pro-arrhythmic.
cau: Clarithromycin, ciprofloxacin {interactions} :: Raise theophylline levels → toxicity || Lower theophylline levels → loss of effect ~ They inhibit its metabolism, raising levels. | Raise antibiotic levels → ototoxicity ~ Theophylline levels rise, risking toxicity. | Block theophylline absorption → treatment failure ~ No absorption effect; levels rise.

## Oxygen (controlled)
use: Hypoxaemia (target 94–98%) {resp-failure}; COPD exacerbation (target 88–92%) {copd-rx}; LTOT {copd-rx}
how: Raises inspired O₂ fraction
howx: Raises haemoglobin concentration ~ Oxygen doesn't make more haemoglobin; it raises FiO₂. | Stimulates the respiratory centre ~ It raises inspired oxygen, not respiratory drive. | Lowers alveolar CO₂ directly ~ It raises inspired O₂; CO₂ may rise in retainers.
se: Hypercapnia in CO₂ retainers; Dry mucosa; Fire risk with smoking
sewhy: In CO₂ retainers, high oxygen worsens V/Q mismatch and reduces ventilatory drive, so CO₂ rises; dry gas irritates mucosa, and oxygen makes fires burn fiercely.
cau: Type 2 respiratory failure / CO₂ retainers {hypovent} :: High-flow O₂ worsens hypercapnia via V/Q mismatch and the Haldane effect || High-flow O₂ causes oxygen toxicity in the brain within minutes ~ The issue is CO₂ retention from V/Q mismatch and the Haldane effect. | High-flow O₂ dries secretions, causing mucus plugging and hypoxia ~ Not mucus; it worsens hypercapnia. | High-flow O₂ lowers CO₂ too fast, causing alkalosis ~ CO₂ rises, not falls.
cau: Smoking with home oxygen {smoking} :: Burns and fires || Oxygen toxicity ~ The danger is fire and burns. | Carbon monoxide poisoning ~ Not CO; oxygen feeds fires. | Worse CO₂ retention ~ The danger is burns and fires.

## Varenicline
use: Smoking cessation {smoking}
how: Partial agonist at α4β2 nicotinic receptors: reduces cravings and the reward from smoking
howx: Full agonist at α4β2 nicotinic receptors: replaces nicotine's reward completely ~ As a partial agonist it eases cravings and blunts the reward. | Antagonist at μ-opioid receptors: blocks the pleasure of smoking ~ That's naltrexone-like; varenicline is a nicotinic partial agonist. | Inhibits dopamine reuptake: reduces cravings and withdrawal ~ That's bupropion's action; varenicline works at α4β2 nicotinic receptors.
se: Nausea; Vivid dreams, insomnia; Headache; Mood change
sewhy: Partial stimulation of nicotinic receptors in the gut and brain causes nausea, headache and vivid dreams or sleep disturbance. Mood change has been reported, so monitor mood, especially with a psychiatric history.
ci: Pregnancy, breastfeeding {pregnancy} :: No safety data; use NRT || Proven teratogen; use bupropion ~ No proven harm, just no data; NRT is preferred (bupropion is avoided too). | Causes fetal nicotine addiction; use e-cigarettes ~ Not the reason; there's no safety data, so NRT is used. | Triggers preterm labour; stop smoking unaided ~ No; there's no safety data, so use NRT.
cau: History of psychiatric illness {depression} :: Monitor mood || Monitor lithium levels ~ No lithium interaction; watch for mood change. | Monitor liver function ~ The concern is mood and behaviour. | Monitor blood glucose ~ Watch mood, not glucose.
cau: End-stage renal disease {ckd} :: Renally cleared || Nephrotoxic ~ Not nephrotoxic; it accumulates. | Hepatically cleared ~ It's renally cleared, so reduce the dose. | Causes hyperkalaemia ~ Not the issue; it's renally cleared.

## Nicotine replacement | patches, gum, inhalator, spray
use: Smoking cessation (combination NRT) {smoking}
how: Replaces nicotine without tar and carbon monoxide
howx: Blocks nicotine receptors so smoking gives no reward ~ NRT supplies nicotine; it doesn't block receptors. | Replaces nicotine and tar but without carbon monoxide ~ There's no tar in NRT. | Speeds nicotine metabolism to shorten withdrawal ~ It replaces nicotine to ease withdrawal.
se: Skin irritation (patch); Nausea; Hiccups; Vivid dreams (overnight patch)
sewhy: Nicotine stimulates nicotinic receptors: patches irritate skin, oral forms cause nausea and hiccups, and overnight patches disturb sleep.
cau: Recent MI or stroke, unstable arrhythmia {acs} :: Nicotine raises HR and BP, but smoking is worse: specialist advice || Nicotine causes coronary thrombosis; never use after MI ~ Smoking is worse than NRT; get specialist advice rather than avoiding it. | Nicotine lowers BP dangerously; halve the dose ~ It raises heart rate and BP. | Patches interact with antiplatelets: stop aspirin ~ No interaction; nicotine raises HR and BP, but smoking is worse.

# gi | Gastrointestinal

## Proton pump inhibitors | omeprazole, lansoprazole
use: Peptic ulcer, GORD {pud-rx}; H. pylori eradication {pud-rx}; Gastroprotection with NSAIDs/DAPT {postmi}
how: Irreversibly block the parietal-cell H⁺/K⁺-ATPase
howx: Reversibly block parietal-cell H₂ receptors ~ That's how famotidine works; PPIs irreversibly block the proton pump. | Neutralise acid already secreted into the stomach ~ That's antacids; PPIs stop acid being secreted. | Block gastrin release from G cells ~ Gastrin actually rises on PPIs; they block the final acid pump.
se: Headache; Diarrhoea; C. difficile; Hypomagnesaemia; Hyponatraemia; Low B12; Fractures; Interstitial nephritis (rare)
sewhy: Headache and diarrhoea are the commonest effects. Less acid lets C. difficile spores survive and reduces absorption of B12, magnesium and calcium (fractures with long-term use); hyponatraemia and interstitial nephritis are rare idiosyncratic effects.
cau: Previous C. difficile {cdiff} :: Less gastric acid lets spores survive || More gastric acid damages the colon lining ~ PPIs reduce acid, which lets spores survive the stomach. | PPIs kill normal gut flora directly ~ They aren't antibiotics; less acid lets spores through. | PPIs stop C. difficile toxin being cleared in bile ~ No; acid suppression lets spores survive.
cau: With clopidogrel (omeprazole, esomeprazole) {interactions} :: Reduces clopidogrel activation; use lansoprazole || Raises clopidogrel levels → bleeding; use omeprazole ~ Omeprazole lowers activation (CYP2C19); lansoprazole is preferred. | Blocks clopidogrel absorption; separate by 4 hours ~ It's metabolic (CYP2C19), so spacing doesn't help; switch PPI. | Increases GI bleeding; stop the PPI ~ PPIs protect against GI bleeding; the problem is less clopidogrel activation.
cau: Osteoporosis {osteoporosis} :: Long-term use ↑ fracture risk || Long-term use ↑ vitamin D toxicity ~ No; less acid reduces calcium absorption, raising fracture risk. | Short-term use ↑ calcium levels ~ The concern is long-term fracture risk. | Long-term use ↑ osteonecrosis of the jaw ~ Jaw osteonecrosis is a bisphosphonate risk; PPIs raise fracture risk.

## Loperamide
use: Acute or chronic diarrhoea {diarrhoea-rx}; IBS-D {ibs-rx}
how: Peripheral μ-opioid agonist: slows gut motility, ↑ anal tone; doesn't cross the BBB
howx: Central μ-opioid agonist: slows gut motility, ↓ anal tone; crosses the BBB ~ It acts on gut μ receptors and doesn't reach the brain at normal doses. | Peripheral κ-opioid antagonist: speeds gut motility, ↓ anal tone ~ It's a μ-opioid agonist that slows motility. | Binds bile acids in the gut: firms stool, ↑ anal tone ~ That's colestyramine; loperamide is a peripheral μ-opioid agonist.
se: Constipation; Cramps; Bloating; Arrhythmias in overdose
sewhy: As a gut μ-opioid agonist it slows transit (constipation, cramps, bloating); in large overdoses it blocks cardiac channels, causing arrhythmias.
ci: Bloody diarrhoea or fever (dysentery) {dysentery} :: Keeps invasive bacteria and toxins in the gut || Masks the fever, delaying diagnosis ~ It doesn't affect fever; slowing the gut traps invasive bacteria and toxins. | Kills protective gut flora ~ It's not antibacterial; it keeps pathogens in the gut. | Causes rebound diarrhoea when stopped ~ Not the reason; it traps invasive bacteria and toxins.
ci: C. difficile or antibiotic-associated colitis {cdiff} :: Risk of toxic megacolon || Risk of a perforated ulcer ~ The danger is toxic megacolon. | Risk of C. difficile resistance ~ Not resistance; toxic megacolon. | Risk of dehydration ~ It reduces fluid loss; the danger is toxic megacolon.
ci: Acute ulcerative colitis {toxicmega} :: Can precipitate toxic megacolon || Can precipitate a relapse months later ~ The danger is immediate: toxic megacolon. | Can precipitate small-bowel obstruction ~ In acute colitis the danger is toxic megacolon. | Can precipitate colorectal cancer ~ No; it can precipitate toxic megacolon.

## Bulk-forming laxatives | ispaghula husk
use: Chronic constipation {laxatives}; IBS-C {ibs-rx}
how: Retain water → bulkier stool → stimulates peristalsis
howx: Coat the stool with oil → easier passage, no change in bulk ~ That's a lubricant (liquid paraffin); ispaghula holds water and adds bulk. | Absorb water from stool → firmer stool → slower transit ~ They retain water in the stool, making it bulkier and softer. | Ferment to gas → distend the colon → trigger the defecation reflex ~ Gas is a side effect, not the mechanism; they add bulk.
se: Bloating; Flatulence; Obstruction if taken without enough fluid
sewhy: Fibre is fermented by gut bacteria (gas, bloating) and swells with water, so without enough fluid it can cause obstruction.
ci: Bowel obstruction or faecal impaction {obstruction} :: Adds bulk behind a blockage || Speeds transit past the blockage ~ It can't pass; it adds bulk behind it. | Causes rebound constipation ~ No; it adds bulk behind the blockage. | Irritates the bowel wall → ischaemia ~ Not irritation; bulk builds up behind the blockage.
ci: Opioid-induced constipation {laxatives} :: Won't overcome reduced motility || Interacts with opioids to cause sedation ~ No interaction; bulk can't overcome slowed motility. | Speeds opioid absorption ~ No; they just don't overcome reduced motility. | Triggers opioid withdrawal ~ No; they're simply ineffective against an opioid-slowed gut.

## Osmotic laxatives | macrogol, lactulose
use: Constipation and faecal impaction (macrogol) {laxatives}; Hepatic encephalopathy (lactulose) {liver}
how: Hold water in the bowel lumen by osmosis
howx: Draw water out of the bowel lumen into the blood ~ They hold water in the lumen, softening stool. | Block water reabsorption channels (aquaporins) in the colon ~ They work by osmosis, not by blocking channels. | Neutralise colonic acid to soften stool ~ They hold water osmotically.
se: Bloating, flatulence (lactulose); Cramps; Diarrhoea; Electrolyte disturbance
sewhy: Unabsorbed sugars or polymers hold water in the bowel (loose stools, and cramps or diarrhoea if the dose is too high); bacteria ferment lactulose (gas, bloating), and excess water loss can disturb electrolytes.
ci: Bowel obstruction or perforation {obstruction} :: Increases pressure behind the obstruction || Reduces bowel blood flow by osmosis ~ The concern is fluid and pressure building behind the blockage. | Causes electrolyte loss → ileus ~ Not the main reason; it raises pressure behind the obstruction. | Speeds transit through the blockage ~ It can't pass; pressure builds behind it.
ci: Severe inflammatory bowel disease / toxic megacolon {toxicmega} :: Risk of perforation || Risk of dehydration ~ The danger is perforating a fragile colon. | Risk of fistula ~ Perforation is the risk. | Risk of IBD relapse ~ Not relapse; perforation.

## Stimulant laxatives | senna, bisacodyl, sodium picosulfate
use: Constipation, including opioid-induced {laxatives}
how: Stimulate enteric nerves → ↑ colonic motility and secretion
howx: Block enteric nerves → ↓ colonic water absorption ~ They stimulate enteric nerves, increasing motility and secretion. | Stimulate colonic μ-opioid receptors → ↑ motility ~ μ-opioid stimulation slows the gut; they act on enteric nerves. | Stimulate gastric acid → a faster gastrocolic reflex ~ No; they stimulate colonic enteric nerves.
se: Abdominal cramps; Diarrhoea; Hypokalaemia (overuse)
sewhy: They stimulate colonic nerves and muscle (cramps, diarrhoea); chronic overuse causes potassium loss.
ci: Bowel obstruction {obstruction} :: Forceful peristalsis against a blockage → perforation || Gentle peristalsis can't pass the blockage, so no effect ~ Stimulants drive forceful peristalsis, risking perforation. | Electrolyte loss causes paralytic ileus ~ Not the reason; forceful contraction against a blockage can perforate. | The bowel wall absorbs the drug → toxicity ~ No; it's forceful peristalsis against a blockage.
ci: Acute IBD or toxic megacolon {toxicmega} :: Risk of perforation || Risk of colonic melanosis ~ Melanosis coli is harmless pigmentation; the danger is perforation. | Risk of rebound constipation ~ The danger is perforation. | Risk of IBD relapse ~ Not relapse; perforation.

## Metoclopramide
use: Nausea and vomiting {antiemetic}; Migraine-associated nausea {migraine}
how: D2 antagonist (CTZ) with prokinetic effect
howx: D2 agonist (CTZ) with antimotility effect ~ It blocks D2 and speeds gastric emptying. | NK1 antagonist (brainstem) with antisecretory effect ~ That's aprepitant-like; metoclopramide blocks D2 and is prokinetic. | D2 antagonist (basal ganglia only) with sedative effect ~ Its antiemetic effect is at the CTZ, and it speeds gut emptying.
se: Acute dystonia (young women); Parkinsonism (older people); Tardive dyskinesia; Raised prolactin; Drowsiness
sewhy: It crosses into the brain and blocks dopamine D2 receptors. In the basal ganglia this causes acute dystonia (especially in young women), parkinsonism (especially in older people) and, with long use, tardive dyskinesia, hence the 5-day limit; in the pituitary it raises prolactin, and central effects cause drowsiness.
ci: Bowel obstruction or perforation {obstruction} :: Prokinetic drive against a blockage || Antimotility effect hides the blockage ~ It's prokinetic, pushing against the blockage. | Causes hypokalaemia → ileus ~ Not the reason; it drives peristalsis against the blockage. | D2 blockade raises gut secretions → perforation ~ The issue is its prokinetic drive.
ci: Parkinson's disease {pd} :: D2 blockade worsens parkinsonism; use domperidone || D2 stimulation worsens dyskinesia; use haloperidol ~ It blocks D2 centrally (and haloperidol is worse); domperidone doesn't cross the BBB. | Interferes with levodopa absorption; use ondansetron ~ The issue is central D2 blockade; domperidone is the usual choice. | Causes hypotension with levodopa; use cyclizine ~ The issue is central D2 blockade worsening parkinsonism.
ci: Phaeochromocytoma {htn} :: Can trigger a hypertensive crisis || Can trigger a hypoglycaemic crisis ~ It can release catecholamines, causing a hypertensive crisis. | Can trigger an adrenal crisis ~ Not adrenal insufficiency; a catecholamine surge. | Can trigger a thyroid storm ~ No; it can cause a hypertensive crisis.

## Ondansetron
use: Chemotherapy and post-op nausea {antiemetic}; Hyperemesis gravidarum (second line) {pregnancy}
how: 5-HT3 antagonist (gut vagal afferents and CTZ)
howx: 5-HT4 agonist (gut wall) with prokinetic effect ~ It blocks 5-HT3 receptors on vagal afferents and the CTZ. | 5-HT3 agonist (vomiting centre and cortex) ~ It's an antagonist, acting on vagal afferents and the CTZ. | Muscarinic antagonist (vestibular nuclei) ~ That's hyoscine's motion-sickness action; ondansetron blocks 5-HT3.
se: Constipation; Headache; QT prolongation
sewhy: Blocking 5-HT3 receptors in the gut slows transit (constipation) and causes headache; it can prolong QT.
ci: Congenital long QT syndrome {arrhythmia} :: Further QT prolongation → torsades || QT shortening → VF ~ It prolongs QT. | Further PR prolongation → heart block ~ The concern is QT prolongation and torsades. | Further QT prolongation → complete heart block ~ QT prolongation leads to torsades, not heart block.
cau: First trimester of pregnancy {pregnancy} :: Small ↑ risk of cleft lip/palate || Small ↑ risk of limb reduction defects ~ The signal was a small rise in cleft lip/palate. | Large ↑ risk of miscarriage ~ No; there's a small orofacial cleft signal. | Small ↑ risk of hyperemesis ~ It treats hyperemesis; the concern is a small rise in clefts.

## Cyclizine
use: Nausea and vomiting, vestibular and post-op {antiemetic}
how: H1 antihistamine (also antimuscarinic) acting on the vomiting centre
howx: H2 antihistamine (also antiemetic) acting on the stomach ~ It's an H1 antihistamine acting centrally. | Dopamine antagonist (also antihistamine) acting on the gut wall ~ It's an H1 antihistamine with antimuscarinic effects. | H1 agonist (also cholinergic) acting on the vestibular nuclei ~ It blocks H1 (and muscarinic) receptors.
se: Drowsiness; Dry mouth; Blurred vision; Urinary retention; Tachycardia
sewhy: As an H1 antihistamine it sedates (drowsiness), and its antimuscarinic effects cause dry mouth, blurred vision, urinary retention and tachycardia.
cau: Severe heart failure {hf} :: Raises heart rate and afterload || Causes fluid retention ~ The concern is raised heart rate and afterload. | Lowers heart rate and contractility ~ It raises heart rate and afterload. | Interacts with diuretics → hypokalaemia ~ No; it raises heart rate and afterload.
cau: Angle-closure glaucoma, urinary retention {glaucoma} :: Antimuscarinic effects || Antihistamine sedation ~ The problem is its antimuscarinic action. | Cholinergic effects ~ It's anticholinergic (antimuscarinic). | Dopamine blockade ~ Not dopamine; antimuscarinic effects.

## Mesalazine (5-ASA)
use: Ulcerative colitis induction and maintenance {ibd-rx}
how: Topical anti-inflammatory in the colon (↓ prostaglandins, leukotrienes, NF-κB)
howx: Systemic immunosuppressant (↓ T-cell proliferation) ~ It acts topically on the colonic lining. | Topical antibacterial in the colon (kills invasive bacteria) ~ It's anti-inflammatory, not antibacterial. | Topical steroid in the colon (glucocorticoid receptors) ~ It's an aminosalicylate, not a steroid.
se: GI upset; Headache; Interstitial nephritis; Blood dyscrasias; Pancreatitis
sewhy: GI upset and headache are common and mild. The serious effects are idiosyncratic: interstitial nephritis (monitor renal function), blood dyscrasias (report unexplained bleeding or sore throat) and pancreatitis.
ci: Severe renal impairment {ckd} :: Can cause interstitial nephritis || Can cause kidney stones ~ The renal risk is interstitial nephritis. | Can cause hyperkalaemia ~ Not the reason; interstitial nephritis. | Can cause renal artery stenosis ~ No; interstitial nephritis.
ci: Salicylate hypersensitivity {hypersens} :: Structurally related to aspirin || Structurally related to penicillin ~ Mesalazine is a salicylate, like aspirin. | Releases histamine directly ~ Not the reason; it's a salicylate. | Contains a sulfa group ~ That's sulfasalazine; mesalazine is related to aspirin.

## Thiopurines | azathioprine, mercaptopurine
use: IBD maintenance {ibd-rx}; Autoimmune disease, transplant {ra}
how: Purine antimetabolite → ↓ lymphocyte proliferation
howx: Pyrimidine antimetabolite → ↓ neutrophil production ~ They're purine analogues that stop lymphocytes proliferating. | Calcineurin inhibitor → ↓ IL-2 and T-cell activation ~ That's ciclosporin and tacrolimus; thiopurines block purine synthesis. | Monoclonal antibody → depletes B lymphocytes ~ That's rituximab; thiopurines are oral purine antimetabolites.
se: Bone marrow suppression; Hepatotoxicity; Pancreatitis; Infections; Skin cancer, lymphoma; Nausea
sewhy: Thiopurines block purine synthesis in dividing cells, so they suppress the marrow and immunity (infections, skin cancer, lymphoma); they can also damage the liver and pancreas, and nausea is common early on. Low TPMT activity increases toxicity.
ci: Absent TPMT activity {ibd-rx} :: Can't metabolise the drug → severe marrow failure; check TPMT first || Can't activate the drug → no effect; check TPMT after a month ~ Without TPMT, toxic metabolites build up → marrow failure. | Can't excrete the drug → kidney failure; check eGFR first ~ The issue is marrow toxicity from absent TPMT. | Can't metabolise the drug → severe pancreatitis; check amylase first ~ Pancreatitis is a side effect unrelated to TPMT; the risk is marrow failure.
ci: With allopurinol (unless dose cut) {gout-rx} :: Xanthine oxidase is blocked → toxic thiopurine levels || TPMT is induced → thiopurines stop working ~ Allopurinol blocks xanthine oxidase, so thiopurine levels rise. | Urate crystals form in the marrow ~ No; blocking xanthine oxidase raises thiopurine levels. | Xanthine oxidase is activated → low thiopurine levels ~ It's inhibited, so levels rise to toxic.
cau: Live vaccines {vaccine} :: Immunosuppressed patients can be infected by the vaccine strain || The vaccine lowers thiopurine levels ~ No interaction; the live strain can infect an immunosuppressed host. | Vaccines trigger a flare of IBD ~ Not the concern; the vaccine strain can cause infection. | Vaccine antibodies attack the bone marrow ~ No; the live strain can cause disease.

## Anti-TNF biologics | infliximab, adalimumab
use: Moderate–severe IBD {ibd-rx}; Rheumatoid arthritis {ra}; Psoriasis, ankylosing spondylitis {ra}
how: Monoclonal antibodies that neutralise TNF-α
howx: Monoclonal antibodies that neutralise IL-6 ~ That's tocilizumab; infliximab and adalimumab target TNF-α. | Small molecules that block JAK signalling ~ That's tofacitinib; these are anti-TNF antibodies. | Recombinant TNF-α that desensitises its receptor ~ They neutralise TNF-α rather than replace it.
se: Serious infections; TB reactivation; Infusion reactions; Demyelination; Lupus-like syndrome; Skin cancer
sewhy: TNF holds granulomas together and fights infection, so blocking it reactivates latent TB and raises serious infection risk. Infliximab infusions can cause reactions, immune dysregulation can cause demyelination and lupus-like syndromes, and less immune surveillance slightly raises skin cancer risk.
ci: Active or untreated latent TB {tb} :: TNF holds granulomas together → reactivation || TNF triggers granuloma breakdown → spread ~ TNF maintains granulomas; blocking it lets TB reactivate. | The antibody binds TB drugs and inactivates them ~ No interaction; losing TNF lets granulomas fall apart. | TB bacteria make TNF that neutralises the drug ~ No; TNF holds granulomas together.
ci: Active serious infection / sepsis {sepsis} :: Removes a key defence || Raises fever dangerously ~ It removes a key immune defence. | Causes bacterial resistance ~ Not resistance; it removes a key defence. | Triggers a cytokine storm ~ It blocks a cytokine; the issue is losing that defence.
ci: Moderate–severe heart failure {hf} :: Worsens heart failure || Causes heart block ~ The concern is worsening heart failure. | Causes pericarditis ~ No; it worsens heart failure. | Raises potassium ~ No; trials showed worsening heart failure.
ci: Multiple sclerosis / demyelinating disease {ms} :: Can trigger or worsen demyelination || Can trigger optic nerve infection ~ The concern is demyelination. | Can trigger PML in most patients ~ PML is natalizumab's risk; anti-TNF can worsen demyelination. | Can block MS treatments ~ No interaction; it can worsen demyelination.
cau: Hepatitis B (screen first) {hepb} :: Viral reactivation || Viral resistance ~ The risk is hepatitis B reactivation. | Drug hepatotoxicity alone ~ The concern is hep B reactivating. | Vaccine failure ~ Not the reason; viral reactivation.

## Hyoscine butylbromide | Buscopan
use: IBS cramps {ibs-rx}; Colic; Palliative secretions {palliative}
how: Antimuscarinic: relaxes GI smooth muscle; doesn't cross the BBB
howx: Antimuscarinic: relaxes GI smooth muscle; crosses the BBB to stop nausea ~ Butylbromide is quaternary, so it doesn't reach the brain (unlike hyoscine hydrobromide). | Muscarinic agonist: contracts GI smooth muscle; doesn't cross the BBB ~ It blocks muscarinic receptors, relaxing gut muscle. | Nicotinic antagonist: paralyses gut skeletal muscle; doesn't cross the BBB ~ The gut wall is smooth muscle; it's antimuscarinic.
se: Dry mouth; Constipation; Tachycardia; Urinary retention; Blurred vision
sewhy: It blocks muscarinic receptors, so it has the usual antimuscarinic effects: dry mouth, constipation (it slows the gut), tachycardia, urinary retention and blurred vision. It doesn't cross the blood–brain barrier, so unlike hyoscine hydrobromide it doesn't sedate or confuse.
ci: Angle-closure glaucoma {glaucoma} :: Pupil dilation blocks drainage || Pupil constriction blocks drainage ~ Antimuscarinics dilate the pupil. | Raised aqueous production ~ Not production; the dilated pupil blocks drainage. | Raised venous pressure in the eye ~ No; pupil dilation blocks drainage.
ci: Myasthenia gravis {myasthenia} :: Worsens weakness || Causes a cholinergic crisis ~ It's anticholinergic; it worsens weakness. | Blocks pyridostigmine absorption ~ Not absorption; its antimuscarinic action worsens weakness. | Triggers thymoma growth ~ No; it worsens weakness.
ci: Mechanical bowel obstruction or toxic megacolon {toxicmega} :: Stops motility → dilatation and perforation || Speeds motility → perforation at the blockage ~ It stops motility, letting the bowel dilate. | Raises gut secretions → dilatation ~ It reduces secretions; the problem is stopped motility. | Constricts mesenteric vessels → bowel ischaemia ~ No vascular effect; stopped motility lets the bowel dilate.

## Misoprostol
use: NSAID ulcer prevention {pud-rx}; Medical miscarriage and termination management {termination}; Postpartum haemorrhage {labour}
how: Prostaglandin E1 analogue: protects gastric mucosa; contracts the uterus
howx: Prostaglandin E1 antagonist: reduces gastric acid; relaxes the uterus ~ It mimics PGE1, so it contracts the uterus. | H₂ antagonist: reduces gastric acid; no uterine effect ~ It's a prostaglandin analogue with strong uterine effects. | Oxytocin analogue: protects the gastric mucosa; contracts the uterus ~ It's a prostaglandin E1 analogue, not oxytocin.
se: Diarrhoea; Abdominal pain; Uterine cramps and bleeding
sewhy: As a prostaglandin E1 analogue it stimulates gut motility (diarrhoea, cramps) and uterine contraction (cramps, bleeding).
ci: Pregnancy (when used for ulcers) {pregnancy} :: Uterine contractions → miscarriage || Uterine relaxation → bleeding ~ It contracts the uterus, causing miscarriage. | Fetal gastric ulcers → bleeding ~ No; uterine contractions cause miscarriage. | Maternal hypertension → pre-eclampsia ~ No; it causes uterine contractions.

## Orlistat
use: Obesity (with diet) {obesity}
how: Inhibits pancreatic lipase → ~30% less fat absorbed
howx: Inhibits pancreatic amylase → ~30% less carbohydrate absorbed ~ It inhibits lipase, reducing fat absorption. | Suppresses appetite centrally → ~30% fewer calories eaten ~ It acts in the gut lumen, not the brain. | Blocks bile acid reabsorption → ~30% less cholesterol absorbed ~ That's colestyramine-like; orlistat blocks lipase.
se: Oily stools; Faecal urgency, incontinence; Fat-soluble vitamin deficiency
sewhy: Blocking pancreatic lipase leaves fat undigested in the gut (oily stools, urgency) and reduces absorption of fat-soluble vitamins A, D, E and K.
ci: Chronic malabsorption {coeliac} :: Worsens malabsorption and deficiencies || Causes coeliac antibodies to form ~ No; it worsens fat malabsorption. | Blocks gluten digestion ~ No; it worsens existing malabsorption. | Speeds weight gain ~ No; it worsens malabsorption and deficiencies.
ci: Cholestasis {liver} :: Bile flow is already impaired || Bile flow is already excessive ~ In cholestasis bile flow is reduced. | Raises bilirubin directly ~ Not the reason; bile flow is already impaired. | Causes gallstones in everyone ~ No; bile flow is already impaired.

# endo | Diabetes, thyroid, steroids & bone

## Metformin
use: Type 2 diabetes, first line with an SGLT2 inhibitor {t2dm-rx}; PCOS {subfert}; Gestational diabetes {preeclampsia}
how: ↓ hepatic gluconeogenesis, ↑ insulin sensitivity (AMPK)
howx: ↑ hepatic gluconeogenesis, ↓ insulin sensitivity (AMPK) ~ Both arrows are reversed: it cuts liver glucose output and improves sensitivity. | ↓ intestinal carbohydrate digestion (α-glucosidase block) ~ That's acarbose; metformin cuts hepatic glucose output. | Replaces insulin action at GLUT2 in the liver ~ It isn't an insulin substitute; it reduces liver glucose output and improves sensitivity.
se: Diarrhoea, nausea; Metallic taste; B12 deficiency; Lactic acidosis (rare)
sewhy: Metformin concentrates in gut cells, causing GI upset and a metallic taste; it reduces B12 absorption. Because it inhibits mitochondrial lactate use, it can accumulate in renal failure or hypoxia and cause lactic acidosis.
ci: eGFR <30 {ckd} :: Renally cleared → accumulates → lactic acidosis || Builds up and stimulates insulin release → hypoglycaemia ~ Metformin doesn't release insulin and alone rarely causes hypos; accumulation risks lactic acidosis. | Nephrotoxic → speeds CKD progression ~ Not nephrotoxic; it accumulates and risks lactic acidosis. | Hepatically cleared, so no change is needed ~ It's renally cleared; stop it below eGFR 30.
ci: Acute illness, dehydration, sepsis, shock {sepsis} :: Hypoxic tissues make lactate the kidneys can't clear: pause (sick day rules) || Illness raises glucose so much that metformin fails: double the dose ~ Pause it: hypoxia and AKI raise the risk of lactic acidosis. | Vomiting stops absorption: switch to IV metformin ~ There's no IV metformin; pause it during acute illness. | Infection makes metformin cause hypos: pause until eating ~ The danger is lactic acidosis, not hypos.
ci: Iodinated contrast (withhold) {aki} :: Contrast nephropathy can trap metformin || Contrast binds metformin and inactivates it ~ No binding; contrast-induced AKI can make metformin accumulate. | Metformin makes contrast directly nephrotoxic ~ The risk is AKI trapping metformin (lactic acidosis). | Contrast triggers hypoglycaemia with metformin ~ Not hypos; lactic acidosis if AKI develops.
ci: Severe liver disease, alcohol excess {liver} :: The liver normally clears lactate || The liver normally activates metformin ~ Metformin isn't a prodrug; the liver clears lactate. | Metformin is hepatotoxic in cirrhosis ~ Not hepatotoxic; impaired lactate clearance risks acidosis. | Alcohol speeds metformin excretion ~ No; poor liver lactate clearance is the issue.
ci: Diabetic ketoacidosis {dka} :: Adds to metabolic acidosis || Adds to the ketone load ~ It doesn't make ketones; it adds lactic acidosis risk. | Causes hyperkalaemia ~ Not the reason; it adds to acidosis. | Blocks insulin absorption ~ No; it adds to metabolic acidosis.

## Sulfonylureas | gliclazide
use: Type 2 diabetes {t2dm-rx}
how: Close β-cell K_ATP channels → insulin release regardless of glucose
howx: Open β-cell K_ATP channels → insulin release only when glucose is high ~ They close K_ATP channels, releasing insulin whatever the glucose (hence hypos). | Close β-cell K_ATP channels → insulin release only when glucose is high ~ Release happens regardless of glucose, which is why hypos occur. | Block glucagon release from α-cells → lower glucose ~ They act on β-cells to release insulin.
se: Hypoglycaemia; Weight gain; GI upset; Hyponatraemia
sewhy: They make beta cells release insulin whatever the glucose level, causing hypoglycaemia and weight gain (insulin is anabolic). GI upset is common, and they can rarely cause hyponatraemia (an SIADH-like effect).
ci: Type 1 diabetes / DKA {dka} :: Needs working β-cells || Needs working α-cells ~ They act on β-cells, which type 1 lacks. | Needs normal kidneys ~ Not the reason; type 1 has no β-cells to stimulate. | Needs insulin resistance ~ No; it needs functioning β-cells.
ci: Severe renal or hepatic impairment {ckd} :: Prolonged action → severe hypoglycaemia || Shortened action → hyperglycaemia ~ They accumulate, causing prolonged hypos. | Direct nephrotoxicity → AKI ~ Not nephrotoxic; accumulation causes severe hypos. | Prolonged action → weight loss ~ They cause weight gain; accumulation causes hypos.
ci: Pregnancy, breastfeeding {pregnancy} :: Neonatal hypoglycaemia; use insulin || Neonatal hyperglycaemia; use metformin ~ They cross the placenta and cause neonatal hypos; insulin is used. | Fetal macrosomia; use a DPP-4 inhibitor ~ The concern is neonatal hypoglycaemia; insulin is the safe choice. | Fetal kidney damage; use an SGLT2 inhibitor ~ No; neonatal hypoglycaemia, so use insulin.
cau: Elderly, drivers, irregular meals {hypo} :: Hypoglycaemia risk || Weight loss risk ~ They cause weight gain; hypos are the concern. | Ketoacidosis risk ~ The concern is hypoglycaemia. | Dehydration risk ~ Not dehydration; hypos.

## SGLT2 inhibitors | dapagliflozin, empagliflozin
use: Type 2 diabetes, first line with metformin {t2dm-rx}; Heart failure (any EF) {hf-rx}; CKD {ckd}
how: Block glucose (and Na⁺) reabsorption in the proximal tubule → glycosuria
howx: Block glucose (and Na⁺) reabsorption in the collecting duct → glycosuria ~ SGLT2 sits in the proximal tubule. | Block glucose absorption in the small intestine → osmotic diarrhoea ~ They act in the kidney, not the gut. | Stimulate glucose secretion into the loop of Henle → glycosuria ~ They stop glucose being reabsorbed; they don't secrete it.
se: Genital thrush; UTI; Volume depletion, postural hypotension; Euglycaemic DKA; Fournier's gangrene (rare)
sewhy: Glucose in the urine feeds genital and urinary infections, and rarely a genital infection spreads into the perineum (Fournier's gangrene). The osmotic diuresis causes volume depletion; lower insulin needs favour ketone production (DKA with near-normal glucose).
ci: Type 1 diabetes or previous DKA {dka} :: Risk of DKA with near-normal glucose || Risk of severe hypoglycaemia ~ Alone they rarely cause hypos; the danger is DKA with near-normal glucose. | Risk of a hyperosmolar state with very high glucose ~ The DKA they cause can have near-normal glucose. | Risk of worsening insulin resistance ~ No; the risk is DKA with near-normal glucose.
ci: Acute illness or dehydration (sick day rules) {hypovol} :: Osmotic diuresis worsens dehydration; ketosis risk || Glucose retention worsens hyperglycaemia; hypo risk ~ They cause glucose and water loss (osmotic diuresis) and ketosis. | Sodium retention worsens oedema; heart failure risk ~ They lose sodium and water; dehydration and ketosis are the risks. | Osmotic diuresis worsens dehydration; hypoglycaemia risk ~ The other risk is ketosis (DKA), not hypos.
ci: Pregnancy, breastfeeding {pregnancy} :: No safety data || Proven teratogen ~ No proven harm; there's no safety data, so insulin is used. | Causes fetal glycosuria ~ Not the stated reason; there's no safety data. | Causes preterm labour ~ No; there's simply no safety data.

## GLP-1 receptor agonists | semaglutide, liraglutide, tirzepatide (GIP/GLP-1)
use: Type 2 diabetes with CVD, obesity or onset before 40 {t2dm-rx}; Obesity {obesity}
how: Glucose-dependent insulin release, ↓ glucagon, slower gastric emptying, ↓ appetite
howx: Stimulate insulin receptors directly, ↑ glucose uptake into muscle ~ They act on GLP-1 receptors, boosting insulin only when glucose is high. | Glucose-dependent insulin release, ↓ glucagon, faster gastric emptying, ↑ appetite ~ They slow gastric emptying and reduce appetite (hence weight loss). | Block liver glucagon receptors, ↓ glucose output only ~ They lower glucagon release, but also boost insulin, slow emptying and reduce appetite.
se: Nausea, vomiting, diarrhoea; Gallstones; Pancreatitis; Injection-site reactions
sewhy: Slowing gastric emptying and acting on brain satiety centres cause nausea and vomiting; rapid weight loss promotes gallstones, pancreatitis has been reported, and the injections can irritate the skin.
cau: Previous pancreatitis {pancreatitis} :: Can trigger acute pancreatitis; stop if suspected || Can cause chronic pancreatic insufficiency; add enzymes ~ The risk is acute pancreatitis; stop if suspected. | Can cause pancreatic cancer; screen yearly ~ No proven link; the caution is acute pancreatitis. | Can cause hypoglycaemia; halve the dose ~ Not the reason; acute pancreatitis risk.
cau: Personal/family history of medullary thyroid cancer or MEN2 {thyroid} :: C-cell tumours in animal studies (a formal contraindication in US labelling) || Follicular cell tumours in human trials (a formal contraindication in UK labelling) ~ The signal was C-cell tumours in rodents; it's a formal contraindication only in the US. | Iodine content worsens thyroid cancer (a contraindication worldwide) ~ No iodine; the concern is rodent C-cell tumours. | TSH suppression speeds tumour growth (a contraindication in all labelling) ~ Not through TSH; C-cell tumours were seen in animals.
ci: Pregnancy, breastfeeding {pregnancy} :: Stop before conception || Double the dose in pregnancy ~ They're stopped before conception. | Switch to a sulfonylurea ~ Stop before conception; insulin is used if needed. | Continue: proven safe ~ Not proven safe; stop before conception.
cau: Diabetic retinopathy (semaglutide) {microvasc} :: Rapid glucose fall can worsen retinopathy || Raised BP can worsen retinopathy ~ They lower BP if anything; a rapid glucose fall is the concern. | A slow glucose fall can worsen retinopathy ~ It's a rapid fall (early worsening) that's the problem. | Drug deposits build up in the retina ~ No; rapid glucose lowering can worsen retinopathy.

## DPP-4 inhibitors | sitagliptin, linagliptin
use: Type 2 diabetes {t2dm-rx}
how: Block breakdown of endogenous GLP-1 and GIP
howx: Speed breakdown of endogenous glucagon ~ They block DPP-4, which breaks down GLP-1 and GIP. | Block breakdown of endogenous insulin in the liver ~ They protect incretins (GLP-1, GIP), not insulin. | Block GLP-1 and GIP receptors ~ They raise incretin levels; blocking receptors would do the opposite.
se: Pancreatitis (rare); Headache; Nasopharyngitis
sewhy: They raise endogenous incretins only modestly, so side effects are few (headache, nasopharyngitis); pancreatitis is rare.
cau: Previous pancreatitis {pancreatitis} :: Associated with acute pancreatitis || Associated with gallstone ileus ~ The association is with acute pancreatitis. | Associated with pancreatic insufficiency ~ No; acute pancreatitis. | Associated with hypercalcaemia ~ Not the reason; acute pancreatitis.
ci: Type 1 diabetes / DKA {dka} :: Insufficient on their own || Cause DKA in type 1 ~ They don't cause DKA; they're just not enough without insulin. | Destroy any remaining β-cells ~ No; they're insufficient on their own. | Cause severe hypos in type 1 ~ Alone they rarely cause hypos; they're insufficient.

## Pioglitazone
use: Type 2 diabetes {t2dm-rx}
how: PPAR-γ agonist → ↑ insulin sensitivity
howx: PPAR-α agonist → ↓ triglycerides ~ That's fibrates; pioglitazone activates PPAR-γ. | PPAR-γ antagonist → ↑ insulin secretion ~ It activates PPAR-γ, improving insulin sensitivity. | Insulin receptor agonist → ↑ glucose uptake ~ It works through PPAR-γ gene effects.
se: Fluid retention; Weight gain; Fractures; Bladder cancer; Hepatotoxicity
sewhy: PPAR-γ activation makes the kidney retain sodium and water (oedema, heart failure), promotes fat storage (weight gain) and shifts bone precursors away from bone (fractures). It carries a small increased risk of bladder cancer (check for haematuria) and can injure the liver.
ci: Heart failure (any history) {hf} :: Fluid retention precipitates failure || Negative inotropy precipitates failure ~ It causes fluid retention, not weaker contraction. | Hypokalaemia precipitates arrhythmias ~ No; fluid retention precipitates failure. | Raised afterload precipitates failure ~ The issue is fluid retention.
ci: Bladder cancer or uninvestigated haematuria {haematuria} :: Linked to bladder cancer || Linked to kidney stones ~ The link is with bladder cancer. | Linked to renal cell cancer ~ No; bladder cancer. | Linked to UTIs ~ That's SGLT2 inhibitors; pioglitazone is linked to bladder cancer.
ci: Hepatic impairment {liver} :: Hepatotoxic || Nephrotoxic ~ The concern is liver toxicity. | Causes hypoglycaemia ~ Not the reason; it's hepatotoxic. | Raises ammonia ~ No; it's hepatotoxic.

## Insulin | rapid-acting, long-acting, fixed-rate IV
use: Type 1 diabetes {insulin}; Type 2 diabetes {t2dm-rx}; DKA (0.1 units/kg/h) {dka}; Hyperkalaemia (with glucose) {ue}
how: Replaces insulin: glucose uptake (GLUT4), ↓ gluconeogenesis, drives K⁺ into cells
howx: Replaces insulin: glucose uptake (GLUT2), ↑ gluconeogenesis, drives K⁺ out of cells ~ Insulin drives glucose in through GLUT4, suppresses gluconeogenesis and moves K⁺ into cells. | Stimulates the pancreas: more insulin release, ↓ glucagon, drives K⁺ into cells ~ It's given as insulin itself; it doesn't stimulate the pancreas. | Blocks glucagon: ↓ glycogenolysis only, drives K⁺ out of cells ~ It acts on insulin receptors and moves K⁺ into cells.
se: Hypoglycaemia; Weight gain; Lipohypertrophy; Hypokalaemia (IV)
sewhy: Too much insulin relative to food causes hypoglycaemia; it's anabolic (weight gain), injecting in the same spot causes fatty lumps, and it drives potassium into cells.
ci: Hypoglycaemia {hypo} :: Will drop glucose further || Will raise glucose too fast ~ It lowers glucose further. | Won't work until glucose is normal ~ It still works, lowering glucose further. | Causes hyperkalaemia ~ It lowers K⁺; the issue is glucose falling further.
cau: Hypokalaemia (IV insulin) {ue} :: Pushes K⁺ into cells → arrhythmias; replace K⁺ in DKA || Pulls K⁺ out of cells → hyperkalaemia; withhold K⁺ in DKA ~ Insulin pushes K⁺ into cells; replace K⁺ as you treat DKA. | Increases urinary K⁺ loss → cramps; give spironolactone ~ The fall is a shift into cells; replace K⁺. | Pushes K⁺ into cells → seizures; give calcium in DKA ~ The danger is arrhythmias; replace K⁺.
cau: Driving {hypo} :: Inform DVLA; check glucose before driving || Banned from all driving; surrender the licence ~ Most insulin users can drive: inform the DVLA and check glucose first. | Tell the GP only; no glucose checks needed ~ The DVLA must be told, and glucose checked before driving. | Take an extra dose before driving ~ That would cause hypos; check glucose (≥5 mmol/L) before driving.

## Levothyroxine
use: Hypothyroidism {thyroid}
how: Synthetic T4, converted to T3 in tissues
howx: Synthetic T3, converted to T4 in tissues ~ It's T4, converted to the active T3 in tissues. | Stimulates TSH release to boost the thyroid ~ It replaces T4; TSH falls as a result. | Synthetic TSH, stimulating the thyroid gland ~ It's synthetic T4 hormone.
se: Over-replacement: palpitations, AF, weight loss, tremor, osteoporosis, angina
sewhy: Side effects are those of too much thyroid hormone: palpitations and AF, tremor, weight loss, angina and bone loss, so dose by TSH.
ci: Thyrotoxicosis {thyroid} :: Adds more thyroid hormone || Triggers thyroid eye disease ~ Not the reason; it adds more hormone. | Lowers TSH receptor antibodies ~ No; it adds more hormone. | Causes hypothyroidism ~ It adds thyroid hormone, worsening thyrotoxicosis.
ci: Untreated adrenal insufficiency {adrenal} :: Speeds cortisol clearance → adrenal crisis; give steroids first || Blocks ACTH release → adrenal crisis; give levothyroxine first ~ Thyroxine speeds cortisol breakdown; replace steroids first. | Raises aldosterone → hypertension; give spironolactone first ~ Not aldosterone; cortisol clearance rises. | Speeds cortisol clearance → Cushing's; cut the steroid dose ~ Faster clearance worsens the deficiency (crisis); give steroids first.
cau: Ischaemic heart disease, elderly {acs} :: Raised O₂ demand → angina or MI; start low (25 μg) || Coronary vasospasm → MI; avoid completely ~ It raises O₂ demand; start low rather than avoiding it. | Raised O₂ demand → angina; start high to get it over quickly ~ Start low (25 μg) and titrate slowly. | Bradycardia → heart block; start low ~ It speeds the heart, raising O₂ demand.

## Carbimazole | propylthiouracil (PTU)
use: Hyperthyroidism (Graves', toxic nodules) {thyroid}
how: Inhibit thyroid peroxidase → ↓ T4/T3 synthesis
howx: Block TSH receptors → ↓ T4/T3 release ~ They inhibit thyroid peroxidase, stopping hormone synthesis. | Destroy thyroid follicular cells → ↓ T4/T3 synthesis ~ That's radioiodine; carbimazole blocks thyroid peroxidase. | Inhibit thyroid peroxidase → ↑ T4/T3 release ~ Blocking the enzyme reduces hormone production.
se: Agranulocytosis (sore throat → urgent FBC); Rash, itch; Hepatotoxicity (PTU); Teratogenic (carbimazole, first trimester)
sewhy: An idiosyncratic immune reaction can suddenly stop neutrophil production (agranulocytosis), so a sore throat or fever needs an urgent FBC. Rash and itch are common. PTU can cause severe liver failure, and carbimazole is teratogenic in the first trimester, so PTU is used then.
ci: Previous agranulocytosis on the drug {thyroid} :: Life-threatening neutropenia recurs || Thrombocytopenia recurs ~ The risk is neutropenia (agranulocytosis). | Hepatitis recurs ~ Not the reason; agranulocytosis recurs. | Neutropenia was mild and self-limiting ~ It's life-threatening and recurs.
ci: First trimester of pregnancy (carbimazole) {pregnancy} :: Teratogenic (aplasia cutis); use PTU in the first trimester || Teratogenic (cleft palate); use carbimazole in the first trimester ~ Carbimazole is the teratogen (aplasia cutis); PTU is used. | Causes fetal hyperthyroidism; use radioiodine ~ Radioiodine is contraindicated in pregnancy; PTU is used in the first trimester. | Not teratogenic, but causes miscarriage; stop all treatment ~ It's teratogenic, and untreated hyperthyroidism is dangerous; use PTU.
ci: Severe liver disease (PTU) {liver} :: PTU can cause liver failure || PTU can cause kidney failure ~ The risk is liver failure. | PTU accumulates in bile ~ Not the reason; PTU is hepatotoxic. | PTU can cause agranulocytosis only ~ Agranulocytosis is a risk of both, but PTU's specific risk is liver failure.

## Systemic corticosteroids | prednisolone, hydrocortisone, dexamethasone
use: Asthma/COPD exacerbations {asthma-acute}; IBD flares {ibd-rx}; RA and GCA {gca}; Adrenal insufficiency {adrenal}; Severe COVID (dexamethasone) {covid}; MSCC and cerebral oedema {spinal}
how: Glucocorticoid receptor → broad anti-inflammatory and immunosuppressive gene effects
howx: Mineralocorticoid receptor → broad anti-inflammatory gene effects ~ The anti-inflammatory effects come through the glucocorticoid receptor. | Histamine receptor block → broad anti-allergic effects ~ They act through the glucocorticoid receptor on many genes. | Glucocorticoid receptor → broad pro-inflammatory and immune-boosting gene effects ~ They suppress inflammation and immunity.
se: Hyperglycaemia; Hypertension, fluid retention; Hypokalaemia; Osteoporosis, avascular necrosis; Proximal myopathy; Infection; Peptic ulcer; Mood change, psychosis, insomnia; Cushingoid features; Adrenal suppression; Cataract, glaucoma
sewhy: Excess glucocorticoid raises glucose and retains salt and water while losing potassium (hypertension, oedema, hypokalaemia; least with dexamethasone). It breaks down bone and muscle (osteoporosis, avascular necrosis, proximal myopathy), suppresses immunity, impairs gastric mucosal protection, affects mood and sleep, redistributes fat (Cushingoid features) and raises eye pressure and cataract risk. It also suppresses the HPA axis, so stopping suddenly causes adrenal crisis.
ci: Untreated systemic infection or TB {tb} :: Immunosuppression lets infection spread || Steroids inactivate antibiotics ~ No; immunosuppression lets infection spread. | Steroids raise fever dangerously ~ They mask fever; immunosuppression is the danger. | Steroids cause bacterial resistance ~ Not resistance; immunosuppression.
ci: Live vaccines at immunosuppressive doses {vaccine} :: Vaccine strain can cause disease || Vaccine has no effect at all ~ Response may be weak, but the danger is the live strain causing disease. | Vaccine triggers an adrenal crisis ~ No; the live strain can cause disease. | Vaccine causes steroid resistance ~ No; the live strain can cause disease.
ci: Stopping abruptly after >3 weeks {adrenal} :: Suppressed adrenals can't respond → adrenal crisis; taper || Rebound inflammation is the only risk; stop at once ~ Suppressed adrenals risk a crisis; taper. | Overactive adrenals → Cushing's crisis; stop at once ~ The adrenals are suppressed, not overactive; taper. | Suppressed thyroid can't respond → myxoedema; taper ~ It's the adrenals (HPA axis) that are suppressed.
cau: Diabetes {t2dm} :: Raises glucose || Lowers glucose ~ Steroids raise glucose. | Raises ketones directly ~ They raise glucose. | Blocks insulin absorption ~ No; they raise glucose (insulin resistance, gluconeogenesis).
cau: Peptic ulcer (especially with NSAIDs) {pud} :: ↑ ulcer and bleeding risk || ↑ gastric emptying and diarrhoea ~ The concern is ulcers and bleeding. | ↓ PPI absorption ~ No interaction; ulcer and bleeding risk rises. | ↑ H. pylori resistance ~ No; ulcer and bleeding risk.
cau: Psychiatric history {psychosis} :: Steroid psychosis || Lithium toxicity ~ No interaction; steroids can cause psychosis. | Benzodiazepine withdrawal ~ Not related; steroids can cause psychosis. | Dementia ~ Not dementia; steroid psychosis (and mood change).

## Bisphosphonates | alendronic acid, zoledronic acid
use: Osteoporosis, fracture prevention {osteoporosis}; Hypercalcaemia of malignancy (IV) {calcium}; Bone metastases
how: Bind bone mineral and inhibit osteoclasts
howx: Bind bone mineral and stimulate osteoblasts ~ They inhibit osteoclasts (less resorption); they don't build bone directly. | Mimic PTH to build new bone ~ That's teriparatide; bisphosphonates inhibit osteoclasts. | Block RANKL to stop osteoclasts forming ~ That's denosumab; bisphosphonates bind bone and poison osteoclasts.
se: Oesophagitis and ulcers; Osteonecrosis of the jaw; Atypical femoral fractures; Hypocalcaemia; Flu-like symptoms (IV)
sewhy: Tablets irritate the oesophagus if they lodge (take upright with water). Strongly suppressing bone turnover impairs repair (jaw osteonecrosis, atypical fractures), lowering resorption can drop calcium, and IV doses trigger a short flu-like acute-phase reaction.
ci: Oesophageal disorders (stricture, achalasia) {oesoph} :: Tablet lodges → oesophageal ulceration || Tablet lodges → oesophageal varices ~ Varices come from portal hypertension; the tablet causes ulceration. | Absorption fails, so no effect ~ The danger is the tablet ulcerating the oesophagus. | The tablet triggers achalasia ~ No; it lodges and ulcerates.
ci: Can't stay upright for 30 minutes {oesoph} :: Reflux of the tablet damages the oesophagus || Lying down blocks absorption completely ~ The reason is oesophageal damage from reflux. | Lying down causes postural hypotension ~ Not BP; reflux damages the oesophagus. | Lying down raises jaw osteonecrosis risk ~ No; reflux of the tablet damages the oesophagus.
ci: Hypocalcaemia {calcium} :: Lowers calcium further; correct first (and vitamin D) || Raises calcium too fast; correct first ~ They lower calcium; correct it (and vitamin D) first. | Lowers phosphate dangerously; give phosphate ~ The concern is calcium falling. | Lowers calcium further; give vitamin D afterwards ~ Correct calcium and vitamin D before starting.
ci: Severe renal impairment (eGFR <35) {ckd} :: Renally excreted; nephrotoxic IV || Hepatically excreted; hepatotoxic IV ~ They're renally excreted, and IV doses are nephrotoxic. | Renally excreted; causes hyperkalaemia ~ The concern is accumulation and IV nephrotoxicity. | Accumulates in bone, causing fractures ~ Not the reason; renal excretion and nephrotoxicity.

## Calcium + vitamin D | Adcal-D3
use: Osteoporosis prevention {osteoporosis}; With bisphosphonates {osteoporosis}
how: Replaces calcium and colecalciferol
howx: Replaces calcium and calcitriol (active vitamin D) ~ Adcal-D3 contains colecalciferol (inactive vitamin D3), not calcitriol. | Replaces calcium and phosphate ~ It replaces calcium and vitamin D3. | Blocks PTH to retain calcium ~ It simply replaces calcium and vitamin D.
se: GI upset; Constipation
sewhy: Calcium salts commonly cause constipation and GI upset.
ci: Hypercalcaemia {calcium} :: Raises calcium further || Lowers calcium too fast ~ It raises calcium further. | Raises phosphate further ~ The concern is calcium. | Causes vitamin D deficiency ~ No; it raises calcium further.
ci: Calcium kidney stones {stones} :: More calcium in the urine || More oxalate in the urine ~ The issue is extra urinary calcium. | Less urine output ~ No; more calcium in the urine. | More urate in the urine ~ No; more calcium.
cau: Sarcoidosis {calcium} :: Granulomas make extra active vitamin D → hypercalcaemia || Granulomas absorb calcium → hypocalcaemia ~ Granulomas activate vitamin D, raising calcium. | Granulomas make PTH → hypercalcaemia ~ They make active vitamin D (1α-hydroxylase), not PTH. | Steroids for sarcoid block calcium absorption ~ Not the reason; granulomas make active vitamin D.

# pain | Pain, emergencies & antidotes

## Paracetamol
use: Mild pain, fever {pain}; Step 1 of analgesic ladder {trauma-pain}
how: Central COX inhibition; weak peripheral anti-inflammatory effect
howx: Peripheral COX inhibition; strong anti-inflammatory effect ~ It acts mainly centrally, with little anti-inflammatory effect (unlike NSAIDs). | Central μ-opioid agonism; weak peripheral effect ~ It isn't an opioid; it inhibits COX centrally. | Central 5-HT3 antagonism; weak peripheral anti-inflammatory effect ~ Its main action is central COX inhibition.
se: Rare at normal doses; Hepatotoxicity in overdose
sewhy: At normal doses it's well tolerated; in overdose glutathione runs out and the toxic metabolite NAPQI damages the liver.
cau: Liver disease, alcohol dependence, weight <50 kg {liver} :: Less glutathione to detoxify NAPQI: reduce dose || More glutathione speeds clearance: increase the dose ~ Glutathione stores are low, so NAPQI builds up: reduce the dose. | Paracetamol is renally excreted: reduce the dose ~ It's metabolised by the liver; low glutathione lets NAPQI build up. | Alcohol blocks paracetamol absorption: increase the dose ~ No; less glutathione means NAPQI accumulates.
cau: Overdose {selfharm} :: Treat with acetylcysteine || Treat with naloxone ~ Naloxone reverses opioids; paracetamol overdose needs acetylcysteine. | Treat with activated charcoal alone ~ Charcoal may help within an hour, but acetylcysteine is the antidote. | Treat with flumazenil ~ That's for benzodiazepines; use acetylcysteine.

## NSAIDs | ibuprofen, naproxen, diclofenac
use: Musculoskeletal pain, OA {ra}; Gout flare {gout-rx}; Renal colic {stones}; Dysmenorrhoea, HMB {hmb}
how: Inhibit COX-1 and COX-2 → ↓ prostaglandins
howx: Inhibit lipoxygenase → ↓ leukotrienes ~ They inhibit COX; blocking COX can actually shunt arachidonic acid towards leukotrienes. | Inhibit COX-1 and COX-2 → ↑ prostaglandins ~ Blocking COX lowers prostaglandin production. | Inhibit phospholipase A2 → ↓ arachidonic acid release ~ That's closer to a steroid effect; NSAIDs inhibit COX.
se: Dyspepsia, GI ulcers and bleeding; AKI; Fluid retention, ↑ BP; CV events (diclofenac, COX-2); Bronchospasm; Hyperkalaemia
sewhy: Blocking prostaglandins removes stomach protection (ulcers, bleeding), constricts the afferent arteriole (AKI, salt retention, raised BP) and lowers renin and aldosterone (hyperkalaemia). As with aspirin, arachidonic acid is shunted towards leukotrienes (bronchospasm); COX-2 selectivity raises thrombotic risk.
ci: Active or previous peptic ulcer / GI bleeding {pud} :: COX-1 block removes protective prostaglandins || COX-2 block raises gastric acid directly ~ COX-1 makes the protective gastric prostaglandins; losing them is the issue. | NSAIDs promote H. pylori growth ~ No; they strip prostaglandin protection. | NSAIDs raise gastrin release ~ No; COX-1 block removes protective prostaglandins.
ci: Severe heart failure {hf} :: Sodium and water retention || Negative inotropy ~ They don't weaken the heart directly; they retain sodium and water. | Coronary vasospasm ~ No; sodium and water retention. | Potassium loss ~ They retain K⁺ if anything; the issue is Na⁺ and water.
ci: AKI or significant renal impairment {aki} :: Block prostaglandin dilation of the afferent arteriole → ↓ GFR || Block prostaglandin constriction of the efferent arteriole → ↓ GFR ~ Prostaglandins dilate the afferent arteriole; losing that drops GFR. | Crystallise in the tubules → obstruction ~ No crystals; afferent vasoconstriction lowers GFR. | Raise angiotensin II at the afferent arteriole → ↑ GFR ~ They lower GFR by removing prostaglandin vasodilation.
ci: NSAID-sensitive asthma {asthma} :: Shunting to leukotrienes → bronchospasm || Shunting to thromboxane → airway oedema ~ Arachidonic acid is shunted to leukotrienes. | Histamine release from mast cells → bronchospasm ~ Not histamine; COX block shunts to leukotrienes. | Prostaglandin excess → bronchospasm ~ Prostaglandins fall; leukotrienes rise.
ci: Third trimester of pregnancy {pregnancy} :: Premature closure of the ductus arteriosus || Premature opening of the foramen ovale ~ The risk is the ductus closing early. | Delayed closure of the ductus arteriosus ~ Prostaglandins keep the ductus open; NSAIDs close it early. | Fetal kidney stones ~ No; ductus closure (and oligohydramnios).
ci: Established CVD (diclofenac, COX-2 inhibitors) {acs} :: ↑ MI and stroke || ↓ statin efficacy ~ The concern is more MIs and strokes. | ↑ heart block ~ No; ↑ MI and stroke. | ↑ VTE only ~ The excess is arterial: MI and stroke.
cau: With anticoagulants, SSRIs, steroids {bleeding} :: ↑ GI bleeding; give a PPI || ↑ renal clearance of warfarin; double the dose ~ The risk is GI bleeding; add a PPI. | ↑ hyperkalaemia; check U&E daily ~ Not the main concern; GI bleeding is. | ↑ GI bleeding; give H. pylori eradication ~ Protect the stomach with a PPI.

## Weak opioids | codeine, tramadol
use: Moderate pain {pain}
how: μ-opioid agonists (codeine is converted to morphine by CYP2D6; tramadol also inhibits 5-HT/NA reuptake)
howx: κ-opioid antagonists (codeine is converted to morphine by CYP3A4; tramadol also blocks NMDA) ~ They're μ agonists; codeine needs CYP2D6, and tramadol inhibits 5-HT/NA reuptake. | μ-opioid agonists (morphine is converted to codeine by CYP2D6; tramadol also releases dopamine) ~ Codeine is converted to morphine, and tramadol inhibits 5-HT/NA reuptake. | δ-opioid agonists (codeine acts unchanged; tramadol also inhibits COX) ~ Codeine is a prodrug (CYP2D6 → morphine); tramadol inhibits 5-HT/NA reuptake.
se: Constipation; Nausea; Drowsiness, dizziness; Dependence; Respiratory depression (overdose, ultra-rapid CYP2D6 metabolisers); Seizures and serotonin syndrome (tramadol)
sewhy: They share the μ-opioid effects of strong opioids, more mildly: constipation, nausea, drowsiness and dependence. Codeine works by being converted to morphine, so ultra-rapid CYP2D6 metabolisers can get dangerous respiratory depression (no codeine under 12). Tramadol also blocks serotonin and noradrenaline reuptake (serotonin syndrome, lowered seizure threshold).
ci: Children under 12, or under 18 after tonsillectomy (codeine) {child} :: Ultra-rapid metabolisers make excess morphine → respiratory arrest || Poor metabolisers make no morphine → uncontrolled pain ~ The danger is ultra-rapid metabolisers making too much morphine. | Children can't convert codeine, so it causes seizures ~ Some convert it too fast, making excess morphine. | Ultra-rapid metabolisers make excess morphine → severe constipation ~ The dangerous effect is respiratory depression.
ci: Breastfeeding (codeine) {pregnancy} :: Morphine passes to the baby || Codeine stops milk production ~ Not the reason; morphine reaches the baby. | Codeine causes neonatal jaundice ~ No; morphine passes to the baby (sedation, apnoea). | Codeine makes milk taste bitter ~ No; morphine passes into milk.
ci: Epilepsy (tramadol) {epilepsy} :: Lowers the seizure threshold || Raises antiepileptic levels ~ No; tramadol lowers the seizure threshold. | Blocks antiepileptic absorption ~ No; it lowers the seizure threshold. | Raises the seizure threshold ~ It lowers it.
ci: With SSRIs or MAOIs (tramadol) {antidep} :: Serotonin syndrome || Neuroleptic malignant syndrome ~ That's antipsychotics; tramadol plus SSRIs causes serotonin syndrome. | Malignant hyperthermia ~ That comes from anaesthetic agents; tramadol plus SSRIs causes serotonin syndrome. | Respiratory depression ~ Not the combination's main risk; serotonin syndrome.

## Strong opioids | morphine, oxycodone
use: Severe pain {pain}; Palliative pain and breathlessness {palliative}; ACS pain (with antiemetic) {stemi}
how: μ-opioid receptor agonists in brain and spinal cord
howx: κ-opioid receptor antagonists in brain and spinal cord ~ Morphine and oxycodone are μ agonists. | μ-opioid receptor antagonists in the gut only ~ They're agonists acting centrally (and in the gut). | NMDA receptor antagonists in the spinal cord ~ That's ketamine; strong opioids are μ agonists.
se: Constipation (always prescribe a laxative); Nausea, vomiting; Drowsiness, confusion; Respiratory depression; Itch; Urinary retention; Dependence
sewhy: μ-receptors in the gut (constipation), CTZ (nausea), brainstem (respiratory depression), cortex (sedation) and bladder (retention), plus histamine release (itch); tolerance and dependence develop.
ci: Respiratory depression or acute type 2 respiratory failure {hypovent} :: Further suppresses the respiratory drive || Triggers bronchospasm through histamine release ~ The issue is reduced respiratory drive. | Raises the brainstem's sensitivity to CO₂ ~ They blunt the response to CO₂. | Paralyses the diaphragm directly ~ No; they suppress the brainstem's respiratory drive.
ci: Paralytic ileus {obstruction} :: Stops gut motility || Speeds gut motility ~ Opioids slow the gut. | Causes gut ischaemia ~ No; they stop motility. | Raises gut secretions ~ They reduce secretions and motility.
cau: Head injury, raised ICP {ich} :: CO₂ retention raises ICP; masks pupils and GCS || CO₂ loss lowers ICP; dilates pupils ~ Opioids cause CO₂ retention (raising ICP) and pinpoint pupils. | Raises BP, increasing ICP; masks headache ~ The issue is CO₂ retention and masking pupils and GCS. | Causes seizures that raise ICP ~ Not seizures; CO₂ retention and masked neuro signs.
cau: Renal impairment (morphine) {crcl} :: Active metabolites accumulate; use oxycodone or alfentanil || Morphine is nephrotoxic; use codeine ~ Not nephrotoxic; its active metabolites build up (and codeine is worse). | Active metabolites are lost in urine; double the dose ~ They accumulate, so switch to oxycodone or alfentanil. | Inactive metabolites accumulate; no change needed ~ Morphine-6-glucuronide is active and accumulates.
cau: With benzodiazepines or gabapentinoids {hypovent} :: Combined respiratory depression || Combined hypertension ~ The risk is combined respiratory depression. | Combined seizures ~ No; respiratory depression. | Combined hepatotoxicity ~ No; combined respiratory depression.

## Naloxone
use: Opioid overdose {selfharm}
how: Competitive μ-opioid antagonist
howx: Non-competitive κ-opioid agonist ~ It's a competitive μ antagonist. | Partial μ-opioid agonist ~ That's buprenorphine; naloxone is a pure antagonist. | Respiratory stimulant at the brainstem ~ It works by displacing opioids from μ receptors.
se: Acute withdrawal (agitation, vomiting); Hypertension; Pulmonary oedema (rare)
sewhy: Naloxone displaces opioids from their receptors, so a big dose triggers sudden withdrawal and a sympathetic surge (agitation, hypertension, pulmonary oedema).
cau: Opioid dependence {selfharm} :: Precipitates withdrawal: titrate small doses || Causes respiratory arrest: avoid completely ~ It reverses respiratory depression; titrate to avoid withdrawal. | Has no effect in dependence: give large doses ~ It works, but precipitates withdrawal; titrate small doses. | Precipitates seizures: give diazepam first ~ The issue is acute withdrawal; titrate.
cau: Long-acting opioids {selfharm} :: Naloxone wears off first → re-sedation; may need an infusion || Naloxone lasts longer → prolonged withdrawal; give one dose ~ Naloxone is shorter-acting, so sedation can return. | Long-acting opioids block naloxone completely ~ It works, but wears off first. | Naloxone converts to an opioid → re-sedation ~ No; it wears off before the opioid does.

## Acetylcysteine
use: Paracetamol overdose {selfharm}
how: Replenishes glutathione to detoxify NAPQI
howx: Blocks paracetamol absorption from the gut ~ That's activated charcoal; acetylcysteine replenishes glutathione. | Binds paracetamol in the blood for renal excretion ~ It restores glutathione, which neutralises NAPQI. | Inhibits CYP2E1 so less NAPQI forms ~ It replenishes glutathione to mop up NAPQI.
se: Anaphylactoid reaction (rash, flushing, bronchospasm, hypotension)
sewhy: The IV infusion causes histamine release (anaphylactoid, not true allergy), with rash, flushing or bronchospasm, usually early; slowing or pausing the infusion helps.
cau: Asthma {asthma} :: Higher risk of bronchospasm; still give if indicated || Higher risk of bronchospasm; never give ~ Still give it if indicated: liver failure is far worse. | Interacts with salbutamol; withhold inhalers ~ No; anaphylactoid bronchospasm is more likely, but still treat. | Raises theophylline levels; check levels first ~ Not the reason; bronchospasm risk, but still give.

## Adrenaline
use: Anaphylaxis (IM 500 μg 1:1000) {anaphylaxis}; Cardiac arrest (1 mg IV) {arrest}; Refractory shock {pressors}
how: α1 vasoconstriction, β1 ↑ heart rate and force, β2 bronchodilation, mast-cell stabilisation
howx: α1 vasodilation, β1 ↓ heart rate and force, β2 bronchoconstriction, mast-cell activation ~ Each effect is reversed: it constricts vessels, speeds the heart, opens airways and stabilises mast cells. | α2 vasoconstriction only, with no cardiac or airway effects ~ It acts on α1, β1 and β2 receptors. | H1 receptor block, β1 ↑ heart rate, β2 bronchodilation, mast-cell stabilisation ~ No antihistamine action; α1 vasoconstriction is key.
se: Tachycardia; Arrhythmias; Hypertension; Anxiety, tremor; Hyperglycaemia; Hypokalaemia
sewhy: Stimulating α and β receptors raises heart rate and BP and can cause arrhythmias. β2 effects cause tremor and anxiety and, as with salbutamol, drive potassium into cells (hypokalaemia); glycogenolysis raises glucose.
cau: Patients on beta-blockers {anaphylaxis} :: May respond poorly; glucagon can help. No contraindication in anaphylaxis or arrest || Contraindicated: give chlorphenamine instead in anaphylaxis ~ Adrenaline is never contraindicated in anaphylaxis or arrest; give glucagon if the response is poor. | Response is exaggerated, so halve the dose ~ Response may be poor, not exaggerated; glucagon can help. | May respond poorly; give insulin to help ~ Glucagon (not insulin) bypasses the β receptor.

## Noradrenaline
use: Septic shock (MAP ≥65) {pressors}
how: Mainly α1 agonist → vasoconstriction, ↑ SVR
howx: Mainly β2 agonist → vasodilation, ↓ SVR ~ It's mainly α1: vasoconstriction raising SVR. | Mainly β1 agonist → ↑ heart rate, ↓ SVR ~ Its main effect is α1 vasoconstriction. | Mainly α2 agonist → ↓ sympathetic outflow, ↓ SVR ~ That's clonidine; noradrenaline constricts vessels through α1.
se: Hypertension; Arrhythmias; Peripheral and gut ischaemia; Extravasation necrosis
sewhy: Strong α1 vasoconstriction raises BP but can starve fingers, toes and gut of blood; its β1 effect can cause arrhythmias, and leaking from the vein causes local necrosis.
ci: Uncorrected hypovolaemia {hypovol} :: Constricting an empty circulation → organ ischaemia; give fluids first || Dilating an empty circulation → hypotension; give fluids first ~ It constricts vessels; in an empty circulation that starves organs. | Causes fluid overload → pulmonary oedema; give diuretics first ~ The circulation is empty; fill it before constricting. | Raises heart rate → arrhythmias; give beta-blockers first ~ The issue is constricting an empty circulation; give fluids first.

## Atropine
use: Symptomatic bradycardia (500 μg) {heartblock}; Organophosphate poisoning {selfharm}
how: Muscarinic antagonist → removes vagal slowing
howx: Muscarinic agonist → increases vagal slowing ~ It blocks muscarinic receptors, removing vagal tone. | β1 agonist → directly speeds the SA node ~ It works by blocking vagal (muscarinic) input. | Nicotinic antagonist → blocks sympathetic ganglia ~ It's antimuscarinic.
se: Tachycardia; Dry mouth; Blurred vision; Urinary retention; Constipation; Confusion (older people)
sewhy: Blocking muscarinic receptors removes parasympathetic tone: tachycardia, dry mouth, blurred vision, urinary retention and constipation. It crosses into the brain, so older people can become confused.
cau: Angle-closure glaucoma, urinary retention {glaucoma} :: Antimuscarinic effects; in emergencies benefit usually outweighs this || Cholinergic effects; never use in emergencies ~ It's antimuscarinic, and in emergencies the benefit usually wins. | α-adrenergic effects; use half-dose in emergencies ~ The issue is antimuscarinic effects; benefit usually outweighs risk. | Antimuscarinic effects; always contraindicated, even in emergencies ~ In emergencies the benefit usually outweighs this.

## Entonox | 50% nitrous oxide / oxygen
use: Short painful procedures, trauma, labour {trauma-pain}
how: Inhaled analgesic gas
howx: Inhaled anaesthetic vapour ~ It's a 50:50 N₂O/O₂ analgesic gas, not a volatile anaesthetic. | Inhaled bronchodilator gas ~ It's an analgesic. | Inhaled opioid aerosol ~ It's nitrous oxide and oxygen.
se: Nausea; Dizziness; B12 inactivation with prolonged or recreational use
sewhy: Nitrous oxide causes nausea and dizziness; it oxidises the cobalt in B12, so prolonged or recreational use causes deficiency and neuropathy.
ci: Pneumothorax {pleural} :: N₂O diffuses into air spaces and expands them || N₂O constricts the pleura and traps air ~ N₂O enters gas spaces faster than nitrogen leaves, expanding them. | Oxygen dissolves the air, shrinking it too fast ~ No; N₂O expands air spaces. | N₂O causes bronchospasm ~ No; it expands air-filled spaces.
ci: Bowel obstruction {obstruction} :: Expands gas in the bowel || Stops bowel peristalsis ~ The issue is gas expansion. | Causes bowel ischaemia directly ~ No; N₂O expands gas in the bowel. | Speeds bowel peristalsis ~ No; it expands bowel gas.
ci: Head injury with reduced GCS {ich} :: Can raise ICP and confuse assessment || Can lower ICP and mask fractures ~ It can raise ICP and cloud the neuro assessment. | Can cause seizures in any head injury ~ Not the reason; raised ICP and a confused assessment. | Can cause hypoxia from bronchospasm ~ No; it can raise ICP and confuse assessment.

# infection | Antibiotics, antivirals & antifungals

## Penicillins | amoxicillin, benzylpenicillin, phenoxymethylpenicillin
use: Community-acquired pneumonia {pneumonia}; H. pylori {pud-rx}; Meningitis and endocarditis (benzylpenicillin) {endocarditis}; Syphilis {sti}
how: Bind penicillin-binding proteins → block cell-wall synthesis (bactericidal)
howx: Bind penicillin-binding proteins → block cell-membrane synthesis (bacteriostatic) ~ They block cell-wall (peptidoglycan) cross-linking and are bactericidal. | Inhibit β-lactamase → protect other antibiotics (no killing of their own) ~ That's clavulanic acid's role; penicillins kill by blocking cell-wall synthesis. | Disrupt the bacterial cell membrane → leakage of contents (bactericidal) ~ That's more like polymyxins; penicillins bind PBPs to block cell-wall synthesis.
se: Hypersensitivity, anaphylaxis; Rash; Diarrhoea; C. difficile
sewhy: Penicillin can act as a hapten and trigger IgE allergy (rash, anaphylaxis); disrupting gut flora causes diarrhoea and C. difficile.
ci: Penicillin allergy {anaphylaxis} :: IgE-mediated anaphylaxis; small cross-reactivity with cephalosporins || T-cell-mediated rash only; no cross-reactivity with cephalosporins ~ The danger is IgE-mediated anaphylaxis, with small cephalosporin cross-reactivity. | IgE-mediated anaphylaxis; complete cross-reactivity with cephalosporins ~ Cross-reactivity is small (about 1–2%). | Direct mast-cell toxicity releasing histamine; cross-reacts with macrolides ~ It's IgE-mediated; macrolides don't cross-react.
ci: Glandular fever (amoxicillin) {hypersens} :: Widespread rash in most people with EBV || Splenic rupture in most people with EBV ~ Splenic rupture comes from EBV itself (avoid contact sport); amoxicillin causes a rash. | Liver failure in most people with EBV ~ No; a widespread rash. | Anaphylaxis in most people with EBV ~ It's a non-allergic rash, not anaphylaxis.
cau: Renal impairment (high doses) {crcl} :: Accumulation → seizures; adjust dose || Nephrotoxicity → AKI; avoid completely ~ They aren't significantly nephrotoxic; high doses accumulate and can cause seizures. | Accumulation → ototoxicity; adjust dose ~ Ototoxicity is an aminoglycoside problem; penicillins can cause seizures. | Rapid clearance → treatment failure; double the dose ~ They accumulate, so reduce the dose.

## Flucloxacillin
use: Cellulitis, impetigo {skin-inf}; Osteomyelitis, septic arthritis {gout-rx}; S. aureus endocarditis {endocarditis}
how: Penicillinase-resistant penicillin (anti-staphylococcal)
howx: Penicillinase-sensitive penicillin (anti-streptococcal only) ~ It resists staphylococcal penicillinase, which is why it treats Staph. | Macrolide active against atypical bacteria ~ It's a penicillin, anti-staphylococcal. | Penicillinase-resistant cephalosporin (anti-MRSA) ~ It's a penicillin, and MRSA is resistant to it.
se: Hypersensitivity, anaphylaxis; GI upset, diarrhoea; Cholestatic jaundice (can be delayed, more in elderly)
sewhy: As a penicillin it shares the class allergy risk and gut effects. Its particular hazard is cholestatic jaundice, which can appear weeks after the course, especially in older people and with courses over 2 weeks.
ci: Penicillin allergy {anaphylaxis} :: It is a penicillin || It's a cephalosporin ~ It's a penicillin. | It contains clavulanic acid ~ That's co-amoxiclav; flucloxacillin itself is a penicillin. | It's derived from sulfonamides ~ No; it's a penicillin.
ci: Previous flucloxacillin-associated jaundice {liver} :: Cholestatic hepatitis recurs || Haemolytic anaemia recurs ~ The risk is cholestatic hepatitis recurring. | Gallstones recur ~ No; cholestatic hepatitis. | Viral hepatitis reactivates ~ No; drug-induced cholestatic hepatitis.

## Co-amoxiclav | amoxicillin + clavulanic acid
use: Aspiration pneumonia, severe CAP {pneumonia}; Bites; Pyelonephritis (if sensitive) {uti}
how: Amoxicillin plus a β-lactamase inhibitor
howx: Amoxicillin plus a protein-synthesis inhibitor ~ Clavulanic acid inhibits β-lactamase. | Amoxicillin plus a cephalosporin ~ It's amoxicillin plus clavulanic acid. | Amoxicillin plus a DNA gyrase inhibitor ~ Clavulanic acid inhibits β-lactamase.
se: Hypersensitivity, rash; Diarrhoea; C. difficile (high risk); Cholestatic jaundice
sewhy: It contains amoxicillin, so it shares penicillin allergy; its broad spectrum disrupts gut flora (diarrhoea, C. difficile), and the clavulanate causes cholestatic jaundice.
ci: Penicillin allergy {anaphylaxis} :: Contains amoxicillin || Contains a cephalosporin ~ It contains amoxicillin (a penicillin). | Contains a sulfonamide ~ No; amoxicillin. | Contains clavulanic acid only ~ It contains amoxicillin.
ci: Previous co-amoxiclav jaundice {liver} :: Cholestatic hepatitis recurs || Hepatitis B reactivates ~ No; drug-induced cholestatic hepatitis recurs. | Pancreatitis recurs ~ No; cholestatic hepatitis. | Haemolysis recurs ~ The risk is cholestatic hepatitis.
cau: History of C. difficile {cdiff} :: Broad spectrum disrupts gut flora || Narrow spectrum selects resistant flora ~ It's broad-spectrum, which disrupts gut flora. | Clavulanic acid feeds C. difficile ~ No; broad-spectrum killing disrupts flora. | Raises gastric acid ~ No; broad spectrum disrupts gut flora.

## Piperacillin–tazobactam | Tazocin
use: Neutropenic sepsis (within 1 h) {neutropenia}; Hospital-acquired pneumonia {pneumonia}; Severe sepsis {sepsis}
how: Broad-spectrum anti-pseudomonal penicillin + β-lactamase inhibitor
howx: Narrow-spectrum anti-staphylococcal penicillin + β-lactamase inhibitor ~ It's broad-spectrum and covers Pseudomonas. | Broad-spectrum anti-pseudomonal cephalosporin + aminoglycoside ~ It's a penicillin (piperacillin) plus a β-lactamase inhibitor (tazobactam). | Broad-spectrum carbapenem + β-lactamase inhibitor ~ Piperacillin is a penicillin, not a carbapenem.
se: Hypersensitivity, rash; Diarrhoea; C. difficile; Hypokalaemia; Thrombocytopenia
sewhy: It's a penicillin (allergy, rash). Very broad cover disrupts gut flora (C. difficile); piperacillin acts as a non-absorbable anion in the distal tubule, increasing potassium loss; and it can lower platelets.
ci: Penicillin allergy {anaphylaxis} :: It is a penicillin || It's a carbapenem ~ Piperacillin is a penicillin. | Tazobactam is a sulfonamide ~ No; piperacillin is a penicillin. | It's a glycopeptide ~ No; it's a penicillin.

## Cephalosporins | cefalexin, cefuroxime, ceftriaxone
use: Meningitis (ceftriaxone) {meningitis}; Gonorrhoea (ceftriaxone 1 g IM) {sti}; Pyelonephritis {uti}; Lower UTI in pregnancy (cefalexin) {uti}
how: β-lactam: block cell-wall synthesis
howx: β-lactamase inhibitor: protect other antibiotics ~ They're bactericidal β-lactams themselves. | β-lactam: block DNA synthesis ~ β-lactams block cell-wall synthesis. | Glycopeptide: block cell-membrane synthesis ~ They're β-lactams acting on the cell wall.
se: Diarrhoea; C. difficile (high risk); Hypersensitivity; Biliary sludge (ceftriaxone)
sewhy: Broad gut flora disruption carries a high C. difficile risk. Allergy can occur, with a small (~1–2%) cross-reaction in people allergic to penicillin. Ceftriaxone binds calcium in bile, forming sludge.
ci: Anaphylaxis to penicillins or cephalosporins {anaphylaxis} :: Cross-reactivity; ~1–2% with penicillin allergy || Cross-reactivity; ~50% with penicillin allergy ~ Cross-reactivity is low (about 1–2%), but a history of anaphylaxis still rules them out. | No cross-reactivity; it's just caution ~ There's a small cross-reactivity. | Cross-reactivity with macrolides ~ Cross-reactivity is with penicillins.
ci: Neonates with jaundice (ceftriaxone) {newborn} :: Displaces bilirubin from albumin → kernicterus || Blocks bilirubin conjugation → haemolysis ~ It displaces bilirubin from albumin, raising free bilirubin. | Displaces bilirubin into bile → gallstones ~ It frees bilirubin into the blood, risking kernicterus. | Causes neonatal hepatitis → jaundice ~ No; bilirubin displacement → kernicterus.
ci: Neonates receiving IV calcium (ceftriaxone) {neonatal-inf} :: Ceftriaxone–calcium precipitates in lungs and kidneys || Calcium inactivates ceftriaxone in the drip ~ The danger is precipitates forming in the lungs and kidneys. | Ceftriaxone causes hypocalcaemia ~ No; ceftriaxone–calcium precipitates. | Calcium raises ceftriaxone toxicity in the liver ~ No; precipitates in lungs and kidneys.

## Carbapenems | meropenem
use: ESBL and resistant gram-negative infection {amr}; Severe hospital infections {sepsis}
how: Broadest-spectrum β-lactam
howx: Narrow-spectrum anti-staphylococcal β-lactam ~ Carbapenems are the broadest-spectrum β-lactams. | Broadest-spectrum aminoglycoside ~ They're β-lactams. | Broadest-spectrum glycopeptide ~ They're β-lactams.
se: Diarrhoea; C. difficile; Seizures (higher doses, renal impairment); Rash
sewhy: As the broadest β-lactams they strongly disrupt gut flora (diarrhoea, C. difficile). Allergy and rash can occur, with low cross-reactivity in penicillin allergy, and they lower the seizure threshold, especially in renal impairment.
ci: Anaphylaxis to β-lactams {anaphylaxis} :: Cross-reactivity (low) || Cross-reactivity (high) ~ It's low, but a history of anaphylaxis still excludes them. | Causes seizures ~ That's a high-dose or valproate issue; here it's cross-reactivity. | No relation between them ~ There's a low cross-reactivity.
ci: With sodium valproate {aed} :: Carbapenems crash valproate levels → breakthrough seizures || Carbapenems raise valproate levels → liver failure ~ They lower valproate levels sharply. | Valproate inactivates carbapenems → treatment failure ~ The problem is valproate levels falling. | Combined bone marrow suppression ~ No; valproate levels crash → seizures.

## Macrolides | clarithromycin, azithromycin, erythromycin
use: Atypical pneumonia (with amoxicillin) {pneumonia}; Penicillin allergy; H. pylori {pud-rx}; Chlamydia if doxycycline isn't suitable, e.g. in pregnancy (azithromycin) {sti}; COPD prophylaxis {copd-rx}
how: Bind 50S ribosome → block protein synthesis
howx: Bind 50S ribosome → block cell-wall synthesis ~ 50S binding blocks protein synthesis. | Bind 60S ribosome → block protein synthesis ~ Bacterial ribosomes are 70S (50S + 30S); macrolides bind 50S. | Bind 50S ribosome → lyse the bacterial membrane ~ They block protein synthesis (mainly bacteriostatic).
se: GI upset (erythromycin); QT prolongation; Hepatotoxicity; Ototoxicity; CYP3A4 inhibition (clarithromycin, erythromycin)
sewhy: Erythromycin stimulates motilin receptors (GI upset). Macrolides block cardiac potassium channels (long QT) and clarithromycin and erythromycin inhibit CYP3A4, raising levels of statins and other drugs. Hepatitis and (mostly high-dose) hearing loss are rare.
ci: Long QT or previous torsades {arrhythmia} :: Blocks cardiac K⁺ channels → arrhythmia || Blocks cardiac Na⁺ channels → heart block ~ They block K⁺ (hERG) channels, prolonging QT. | Opens cardiac K⁺ channels → QT shortening ~ They block K⁺ channels, prolonging QT. | Lowers blood K⁺ → arrhythmia ~ No; direct K⁺ channel block.
ci: With simvastatin (clarithromycin) {interactions} :: CYP3A4 inhibition → rhabdomyolysis; pause the statin || CYP3A4 induction → statin failure; double the statin ~ Clarithromycin inhibits CYP3A4; pause the statin. | Additive liver toxicity; check LFTs ~ The risk is rhabdomyolysis; pause the statin. | Statins block clarithromycin's action; use a higher dose ~ No; statin levels rise.
ci: Myasthenia gravis {myasthenia} :: Impairs neuromuscular transmission || Improves neuromuscular transmission ~ Macrolides impair it. | Causes thymoma growth ~ No; they impair neuromuscular transmission. | Lowers pyridostigmine levels ~ Not an interaction; they impair transmission.
cau: Hypokalaemia or hypomagnesaemia {ue} :: Adds to QT risk || Adds to hepatotoxicity ~ Low K⁺ and Mg²⁺ add to QT risk. | Lowers antibiotic levels ~ No; QT risk. | Adds to ototoxicity ~ No; QT risk.

## Tetracyclines | doxycycline
use: CAP and COPD exacerbations {pneumonia}; Chlamydia, PID {pid}; Cellulitis if penicillin-allergic {skin-inf}; Malaria prophylaxis {malaria}; Acne {acne}
how: Bind 30S ribosome → block protein synthesis (bacteriostatic)
howx: Bind 30S ribosome → block cell-wall synthesis (bactericidal) ~ 30S binding stops tRNA attaching, blocking protein synthesis (bacteriostatic). | Chelate bacterial iron → starve bacteria (bacteriostatic) ~ Chelation is why antacids block their absorption; they act on the 30S ribosome. | Bind 40S ribosome → block protein synthesis (bacteriostatic) ~ 40S is the human ribosomal subunit; tetracyclines bind bacterial 30S.
se: GI upset; Oesophagitis (take upright with water); Photosensitivity; Tooth discoloration; Benign intracranial hypertension
sewhy: GI upset is common. They irritate the oesophagus if they lodge, bind calcium in growing teeth and bone (staining), sensitise skin to sunlight, and can raise intracranial pressure.
ci: Pregnancy {pregnancy} :: Deposits in fetal bones and teeth → discoloration, ↓ bone growth || Deposits in fetal kidneys → renal failure ~ They bind calcium in fetal bones and teeth. | Causes fetal liver failure ~ Maternal liver toxicity can occur, but the fetal issue is deposits in bones and teeth. | Deposits in the fetal brain → seizures ~ No; bones and teeth.
ci: Children under 12 {child} :: Binds calcium in developing teeth → permanent staining || Binds iron in developing marrow → anaemia ~ They bind calcium in teeth and bone. | Binds calcium in developing kidneys → stones ~ The issue is tooth staining. | Binds calcium in developing teeth → enamel overgrowth ~ The effect is permanent staining (and weaker enamel).
ci: Breastfeeding {pregnancy} :: Passes into milk || Stops milk production ~ No; it passes into milk. | Thickens the milk ~ No; it passes into milk. | Causes mastitis ~ No; it passes into milk.
cau: With antacids, iron, calcium, dairy {interactions} :: Chelation stops absorption || Enzyme induction speeds clearance ~ Calcium, iron and antacids bind it in the gut (chelation). | Raised stomach pH destroys the drug ~ No; chelation stops absorption. | Increases absorption → toxicity ~ It reduces absorption.

## Gentamicin | aminoglycosides
use: Gram-negative sepsis, urosepsis {sepsis}; Endocarditis (synergy) {endocarditis}; Neonatal sepsis {neonatal-inf}
how: Bind 30S ribosome → misreading of mRNA (bactericidal, concentration-dependent)
howx: Bind 50S ribosome → block peptide transfer (bacteriostatic, time-dependent) ~ It binds 30S, causing mRNA misreading; killing depends on peak concentration. | Bind 30S ribosome → misreading of mRNA (bacteriostatic, time-dependent) ~ It's bactericidal, and killing depends on concentration. | Inhibit cell-wall synthesis (bactericidal, time-dependent) ~ It acts on the 30S ribosome; peak concentration matters.
se: Nephrotoxicity; Ototoxicity (vestibular and cochlear, irreversible); Neuromuscular blockade
sewhy: Aminoglycosides concentrate in renal tubular cells and inner ear hair cells, causing nephrotoxicity and permanent ototoxicity, and they block neuromuscular transmission; hence level monitoring.
ci: Myasthenia gravis {myasthenia} :: Blocks acetylcholine release → crisis || Boosts acetylcholine release → cholinergic crisis ~ It blocks ACh release, worsening weakness (myasthenic crisis). | Destroys ACh receptors → permanent weakness ~ It blocks ACh release at the junction. | Causes thymus enlargement ~ No; it blocks ACh release.
ci: Pregnancy {pregnancy} :: Damages the fetal 8th cranial nerve → deafness || Damages the fetal 7th cranial nerve → facial palsy ~ Aminoglycosides damage the 8th nerve (hearing). | Causes fetal hypothyroidism ~ No; it damages the fetal 8th nerve (deafness). | Damages the fetal optic nerve → blindness ~ Not the optic nerve; the 8th nerve.
cau: Renal impairment {crcl} :: Toxicity: adjust by levels || Ineffective: double the dose ~ It accumulates; adjust by levels. | No change needed: hepatically cleared ~ It's renally cleared; dose by levels. | Hyperkalaemia: avoid potassium ~ No; toxicity, so adjust by levels.
cau: Pre-existing hearing loss or vestibular disease {hearing} :: Further irreversible damage || Temporary tinnitus only ~ The damage is irreversible. | Hearing aids stop working ~ No; further irreversible damage. | Improves vestibular function ~ No; further irreversible damage.
cau: With loop diuretics or vancomycin {aki} :: Additive ototoxicity and nephrotoxicity || Additive hepatotoxicity ~ The risks are to the ears and kidneys. | Loop diuretics inactivate gentamicin ~ No; ototoxicity and nephrotoxicity add up. | Additive bone marrow suppression ~ No; ears and kidneys.

## Glycopeptides | vancomycin, teicoplanin
use: MRSA {amr}; C. difficile (oral vancomycin) {cdiff}; Line infections, endocarditis {candida}
how: Bind cell-wall precursors (D-Ala-D-Ala) → block cell-wall synthesis
howx: Bind cell-membrane lipids → leak cell contents ~ They bind D-Ala-D-Ala precursors, blocking cell-wall synthesis. | Inhibit cell-wall precursor export in Gram-negatives only ~ They work on Gram-positives; they're too big to cross the Gram-negative outer membrane. | Inhibit β-lactamase → protect cell-wall synthesis ~ They bind D-Ala-D-Ala directly; no β-lactamase action.
se: Nephrotoxicity; Ototoxicity; Red man syndrome (rapid infusion); Neutropenia, thrombocytopenia
sewhy: Like gentamicin, vancomycin is toxic to the kidneys and ears at high levels, and the risks add up when the two are combined (hence level monitoring). Infusing too fast releases histamine (red man syndrome), and long courses can lower white cells and platelets.
cau: Renal impairment {crcl} :: Dose by levels || Avoid entirely ~ It can be used; dose by levels. | Double the dose ~ It accumulates; dose by levels. | No change needed ~ It's renally cleared; dose by levels.
cau: With gentamicin or other nephrotoxins {aki} :: Additive kidney injury || Additive liver injury ~ The concern is kidney injury. | Lower vancomycin levels ~ No; additive kidney injury. | Red man syndrome ~ That comes from fast infusion; here the issue is kidney injury.

## Fluoroquinolones | ciprofloxacin, levofloxacin
use: Pyelonephritis, prostatitis {uti}; Pseudomonas; Severe CAP if penicillin-allergic (levofloxacin) {pneumonia}
how: Inhibit DNA gyrase and topoisomerase IV
howx: Inhibit human topoisomerase II ~ They target bacterial DNA gyrase and topoisomerase IV. | Inhibit DNA polymerase III and DNA ligase ~ Their targets are DNA gyrase and topoisomerase IV. | Inhibit cell-wall transpeptidase ~ They act on DNA supercoiling enzymes.
se: Tendinitis and tendon rupture; QT prolongation; Seizures; C. difficile; Aortic aneurysm/dissection; Neuropathy; Psychiatric effects
sewhy: They damage collagen-rich tissues (tendons, aortic wall) and peripheral nerves, block cardiac potassium channels (long QT), act on GABA receptors (seizures, psychiatric effects) and disrupt gut flora. These effects can be long-lasting and disabling, so since 2024 the MHRA allows them only when other recommended antibiotics are unsuitable.
ci: Previous quinolone tendon problems; caution with steroids {tendon} :: Damage tendon collagen → rupture || Damage tendon nerves → numbness ~ They damage tendon collagen. | Calcify tendons → stiffness ~ No; collagen damage → rupture. | Cause rhabdomyolysis ~ Not muscle; tendon collagen.
ci: Epilepsy {epilepsy} :: Lower the seizure threshold || Raise antiepileptic levels ~ No; they lower the seizure threshold. | Raise the seizure threshold ~ They lower it. | Cause hyponatraemic seizures ~ Not through sodium; they lower the threshold.
ci: Long QT {arrhythmia} :: Torsades risk || Heart block risk ~ QT prolongation risks torsades. | AF risk ~ Torsades. | Bradycardia risk ~ Torsades.
ci: Children and growing adolescents {child} :: Damage growing cartilage || Damage growing nerves ~ The concern is cartilage (arthropathy). | Close growth plates early ~ No; they damage growing cartilage. | Weaken the growing bone marrow ~ No; cartilage.
cau: Aortic aneurysm or risk factors {aaa} :: ↑ aneurysm and dissection || ↑ aortic valve stenosis ~ The risk is aneurysm and dissection. | ↓ BP causing rupture ~ No; collagen damage ↑ aneurysm and dissection. | ↑ aortic thrombosis ~ No; aneurysm and dissection.
cau: Myasthenia gravis {myasthenia} :: Can worsen weakness || Can cause a cholinergic crisis ~ They worsen myasthenic weakness. | Can block pyridostigmine absorption ~ No; they can worsen weakness. | Can improve weakness ~ They can worsen it.
cau: With theophylline {interactions} :: Raises theophylline levels || Lowers theophylline levels ~ Ciprofloxacin inhibits its metabolism, raising levels. | Raises ciprofloxacin levels ~ Theophylline levels rise. | Blocks theophylline absorption ~ No; levels rise.

## Nitrofurantoin
use: Lower UTI (3 days women, 7 days men) {uti}
how: Damages bacterial DNA; concentrates in urine only
howx: Blocks bacterial cell walls; concentrates in blood ~ It damages bacterial DNA and only reaches useful levels in urine. | Damages bacterial DNA; concentrates in kidney tissue ~ It concentrates in urine only, so it can't treat pyelonephritis. | Acidifies urine to kill bacteria; concentrates in urine only ~ It damages bacterial DNA.
se: Nausea; Brown urine; Pulmonary reactions and fibrosis; Hepatitis; Peripheral neuropathy (long-term); Haemolysis (G6PD deficiency)
sewhy: Nausea is common. Its toxic metabolites cause oxidative damage: haemolysis in G6PD deficiency (and in neonates, so not at term), and with long-term use lung fibrosis, hepatitis and neuropathy. It colours urine brown.
ci: eGFR <45 {crcl} :: Too little reaches the urine to work, and it accumulates || Too much reaches the urine and burns the bladder ~ A low eGFR means too little reaches the urine. | It's nephrotoxic and worsens CKD ~ Not nephrotoxic; it doesn't reach the urine and builds up. | It crystallises in the tubules ~ No; too little reaches the urine and it accumulates.
ci: Term pregnancy (36+ weeks) or labour {labour} :: Neonatal haemolysis || Neonatal seizures ~ The risk is haemolysis (immature red cell enzymes). | Preterm labour ~ No; neonatal haemolysis. | Maternal liver failure ~ No; neonatal haemolysis.
ci: G6PD deficiency {g6pd} :: Oxidative haemolysis || Methaemoglobinaemia only ~ The danger is oxidative haemolysis. | Bone marrow failure ~ No; oxidative haemolysis. | Autoimmune haemolysis ~ It's oxidative, not autoimmune.

## Trimethoprim
use: Lower UTI {uti}; Prostatitis
how: Inhibits bacterial dihydrofolate reductase
howx: Inhibits bacterial ribonucleotide reductase ~ It inhibits bacterial dihydrofolate reductase. | Inhibits bacterial dihydropteroate synthase ~ That's sulfonamides (the other half of co-trimoxazole); trimethoprim inhibits DHFR. | Inhibits bacterial thymidylate synthase ~ It inhibits dihydrofolate reductase.
se: Hyperkalaemia; ↑ creatinine (blocks tubular secretion); Rash; Bone marrow suppression
sewhy: It blocks the ENaC sodium channel in the collecting duct like amiloride (high potassium), blocks creatinine secretion (raises creatinine without true kidney damage) and is a folate antagonist (marrow suppression); rash is the commonest allergic reaction.
ci: First trimester of pregnancy {pregnancy} :: Folate antagonist → neural tube defects || Folate excess → fetal overgrowth ~ It antagonises folate, risking neural tube defects. | Causes fetal kidney failure ~ No; folate antagonism → neural tube defects. | Causes fetal hyperkalaemia ~ No; folate antagonism → neural tube defects.
ci: Blood dyscrasias or folate deficiency {anaemia-type} :: Worsens folate-deficient marrow || Worsens iron-deficient marrow ~ It antagonises folate, not iron. | Causes autoimmune haemolysis ~ No; it worsens folate-deficient marrow. | Speeds marrow recovery ~ It worsens folate-deficient marrow.
cau: With ACEi, ARBs, spironolactone {ue} :: Hyperkalaemia || Hyponatraemia ~ Trimethoprim blocks ENaC (like amiloride), raising K⁺. | Hypokalaemia ~ It raises K⁺. | Angioedema ~ No; hyperkalaemia.
cau: With methotrexate {ra} :: Additive antifolate effect → pancytopenia || Additive nephrotoxicity → AKI ~ The main risk is combined antifolate marrow suppression. | Methotrexate inactivates trimethoprim ~ No; additive antifolate effect. | Additive antifolate effect → hepatitis only ~ The danger is pancytopenia.

## Metronidazole
use: Anaerobes, aspiration {pneumonia}; Life-threatening C. difficile (IV, with oral vancomycin) {cdiff}; Bacterial vaginosis, trichomonas, PID {pid}; Giardia, amoebiasis; H. pylori {pud-rx}
how: Forms toxic radicals that damage DNA in anaerobes and protozoa
howx: Inhibits cell-wall synthesis in aerobes and fungi ~ It forms DNA-damaging radicals, active only in anaerobes and protozoa. | Forms toxic radicals that damage DNA in aerobes only ~ It needs anaerobic reduction to activate. | Binds the 30S ribosome in anaerobes and protozoa ~ It damages DNA through radicals.
se: Metallic taste; Nausea; Dark urine; Disulfiram-like reaction with alcohol; Peripheral neuropathy (prolonged use)
sewhy: It causes a metallic taste and nausea and darkens urine. It blocks aldehyde dehydrogenase, so alcohol causes flushing, vomiting and tachycardia (a disulfiram-like reaction). Prolonged courses can damage peripheral nerves, and it raises the INR with warfarin.
ci: Alcohol during treatment and for 48 h after {alcohol} :: Blocks aldehyde dehydrogenase → flushing, vomiting, tachycardia || Blocks alcohol dehydrogenase → prolonged drunkenness ~ It blocks aldehyde dehydrogenase, so acetaldehyde builds up (disulfiram-like). | Alcohol inactivates metronidazole → treatment failure ~ No; acetaldehyde builds up. | Additive liver toxicity → hepatitis ~ No; a disulfiram-like reaction.
cau: Warfarin {anticoag} :: Raises the INR || Lowers the INR ~ It inhibits warfarin metabolism, raising the INR. | Causes vitamin K overload ~ No; it raises the INR. | Blocks warfarin absorption ~ No; the INR rises.

## Anti-TB drugs | rifampicin, isoniazid, pyrazinamide, ethambutol
use: Active TB: RIPE for 2 months, then RI for 4 months {tb}
how: R: RNA polymerase; I: mycolic acid synthesis; P: acts at acidic pH; E: arabinogalactan synthesis
howx: R: mycolic acid synthesis; I: RNA polymerase; P: arabinogalactan synthesis; E: acts at acidic pH ~ Swapped: rifampicin hits RNA polymerase, isoniazid mycolic acid, ethambutol arabinogalactan. | R: cell-wall peptidoglycan; I: RNA polymerase; P: mycolic acid; E: protein synthesis ~ Rifampicin blocks RNA polymerase and isoniazid blocks mycolic acid synthesis. | R: RNA polymerase; I: arabinogalactan synthesis; P: mycolic acid synthesis; E: acts at acidic pH ~ Isoniazid blocks mycolic acid, ethambutol arabinogalactan; pyrazinamide works in acid.
se: Rifampicin: orange secretions, hepatitis, enzyme induction; Isoniazid: neuropathy (give pyridoxine), hepatitis; Pyrazinamide: hepatitis, gout; Ethambutol: optic neuritis
sewhy: Each drug has its own toxicities: rifampicin colours secretions and induces enzymes, isoniazid depletes B6 (neuropathy), pyrazinamide reduces urate excretion (gout), ethambutol damages the optic nerve; three of them can cause hepatitis.
ci: Jaundice or active liver disease {liver} :: R, I and P are all hepatotoxic || E alone is hepatotoxic ~ Rifampicin, isoniazid and pyrazinamide are the hepatotoxic ones. | R, I and P are all nephrotoxic ~ They're hepatotoxic. | Jaundice stops the drugs being absorbed ~ No; three of the four are hepatotoxic.
ci: Optic neuritis or poor vision (ethambutol) {eye} :: Causes optic neuritis; check acuity and colour vision first || Causes cataracts; check intraocular pressure first ~ Ethambutol causes optic neuritis; check acuity and red–green vision. | Causes retinal detachment; check the fundus first ~ No; optic neuritis. | Stains contact lenses orange; check lenses first ~ That's rifampicin; ethambutol causes optic neuritis.
ci: Acute gout (pyrazinamide) {gout} :: Raises urate || Lowers urate ~ It raises urate. | Raises calcium ~ No; urate. | Lowers urine pH only ~ It raises urate by reducing excretion.
cau: Rifampicin with the pill, warfarin, DOACs, HIV drugs {interactions} :: Enzyme induction → contraceptive and anticoagulant failure || Enzyme inhibition → contraceptive and anticoagulant toxicity ~ Rifampicin induces enzymes, lowering their levels. | Chelation → reduced absorption of both ~ No; enzyme induction. | Orange discoloration inactivates them ~ No; enzyme induction lowers their levels.
cau: Isoniazid in neuropathy risk {neuropathy} :: Depletes pyridoxine || Depletes vitamin B12 ~ It depletes pyridoxine (B6); give it prophylactically. | Depletes thiamine ~ No; pyridoxine. | Depletes folate ~ No; pyridoxine.

## Aciclovir | valaciclovir
use: Herpes simplex, shingles, chickenpox in adults {antiviral}; HSV encephalitis (IV) {hsv-enceph}
how: Activated by viral thymidine kinase → blocks viral DNA polymerase
howx: Activated by human thymidine kinase → blocks human DNA polymerase ~ Viral thymidine kinase activates it, so it targets infected cells. | Activated by viral protease → blocks viral RNA polymerase ~ Thymidine kinase activates it; it blocks viral DNA polymerase. | Blocks viral entry by binding envelope glycoproteins ~ It acts inside cells on viral DNA polymerase.
se: GI upset; Headache; Crystal nephropathy (IV: hydrate); Neurotoxicity (confusion)
sewhy: Tablets commonly cause GI upset and headache. IV aciclovir can crystallise in renal tubules if the patient is dehydrated, and at high levels (especially in renal failure) it causes confusion.
cau: Renal impairment {crcl} :: Accumulates → neurotoxicity; reduce dose || Accumulates → hepatotoxicity; reduce dose ~ The toxicity is neurological (confusion, tremor). | Cleared faster → treatment failure; increase dose ~ It accumulates. | Accumulates → ototoxicity; stop it ~ Neurotoxicity, and reduce the dose rather than stopping.
cau: Dehydration with IV use {aki} :: Crystals precipitate in tubules || Crystals precipitate in joints ~ In the kidney tubules. | Dehydration lowers aciclovir levels ~ No; crystals form in the tubules. | Causes hypernatraemia ~ No; crystals precipitate in the tubules.

## Oseltamivir
use: Influenza in at-risk or hospitalised patients (ideally within 48 h) {antiviral}
how: Neuraminidase inhibitor → new virions can't be released
howx: Haemagglutinin inhibitor → virions can't enter cells ~ It blocks neuraminidase, trapping new virions on the cell. | Neuraminidase activator → virions are released early ~ It inhibits neuraminidase. | M2 ion channel blocker → virus can't uncoat ~ That's amantadine; oseltamivir blocks neuraminidase.
se: Nausea, vomiting; Headache; Neuropsychiatric effects (children)
sewhy: It's generally well tolerated: nausea, vomiting and headache are the common effects, and neuropsychiatric effects have been reported in children.
cau: Renal impairment {crcl} :: Reduce dose || Double the dose ~ It's renally cleared: reduce the dose. | Avoid completely ~ It can be used at a reduced dose. | Give IV only ~ No; reduce the dose.

## Nirmatrelvir + ritonavir | Paxlovid
use: COVID-19 in high-risk outpatients (within 5 days) {covid}
how: Viral protease inhibitor; ritonavir boosts it by blocking CYP3A4
howx: Viral protease inhibitor; ritonavir boosts it by inducing CYP3A4 ~ Ritonavir inhibits CYP3A4, raising nirmatrelvir levels. | Viral RNA polymerase inhibitor; ritonavir blocks viral entry ~ Nirmatrelvir inhibits the main protease; ritonavir is a booster. | Neuraminidase inhibitor; ritonavir boosts it by blocking renal excretion ~ Nirmatrelvir blocks the SARS-CoV-2 protease; ritonavir blocks CYP3A4.
se: Altered taste; Diarrhoea
sewhy: Altered taste and diarrhoea are common; the main danger is ritonavir inhibiting CYP3A4, raising levels of many other drugs.
ci: Drugs dependent on CYP3A4 (amiodarone, simvastatin, some anticoagulants, ciclosporin) {interactions} :: Ritonavir raises their levels dangerously || Ritonavir lowers their levels dangerously ~ It inhibits CYP3A4, raising levels. | They lower nirmatrelvir levels ~ The danger is their levels rising. | Ritonavir blocks their absorption ~ No; CYP3A4 inhibition raises their levels.
ci: Severe liver impairment {liver} :: Reduced clearance || Increased clearance ~ Clearance falls, raising levels. | Direct nephrotoxicity ~ Not the reason; reduced clearance. | The drug can't be activated ~ No; reduced clearance.
cau: Renal impairment {interactions} :: Nirmatrelvir is cleared by the kidneys: give a reduced dose || Nirmatrelvir damages the tubules: never give it ~ It isn't avoided for kidney damage; the dose is reduced because clearance falls. | Ritonavir stops working: double the dose ~ Ritonavir still boosts; the nirmatrelvir dose goes down, not up. | The kidneys clear it faster: give extra doses ~ Clearance falls in renal impairment, so the dose is reduced.

## Azole antifungals | fluconazole, voriconazole
use: Candidiasis (step-down) {candida}; Cryptococcal disease; Aspergillosis (voriconazole) {antifungal}
how: Inhibit ergosterol synthesis (CYP51)
howx: Inhibit fungal cell-wall glucan synthesis ~ That's echinocandins; azoles block ergosterol synthesis. | Inhibit fungal DNA synthesis (cytosine deaminase) ~ That's flucytosine; azoles block ergosterol synthesis. | Stimulate ergosterol synthesis (CYP51) ~ They inhibit it.
se: GI upset; Hepatotoxicity; QT prolongation; Rash; Visual disturbance (voriconazole)
sewhy: GI upset and rash are common. Azoles inhibit fungal and human CYP enzymes (interactions, hepatotoxicity) and block cardiac potassium channels (long QT); voriconazole affects retinal signalling (visual disturbance).
ci: Long QT or QT-prolonging drugs {arrhythmia} :: Additive QT prolongation || Additive bradycardia ~ The risk is QT prolongation (torsades). | Additive heart block ~ No; QT prolongation. | Additive hypokalaemia ~ No; QT prolongation.
ci: Pregnancy (high doses) {pregnancy} :: Teratogenic || Causes preterm labour ~ High doses are teratogenic. | Causes neonatal jaundice ~ No; teratogenic at high doses. | Causes maternal hypoglycaemia ~ No; teratogenic.
cau: With warfarin, simvastatin, sulfonylureas {interactions} :: CYP inhibition raises their levels || CYP induction lowers their levels ~ Azoles inhibit CYPs, raising levels. | Chelation stops their absorption ~ No; CYP inhibition. | Protein-binding displacement lowers their levels ~ No; CYP inhibition raises them.
cau: Liver disease {liver} :: Hepatotoxic || Nephrotoxic ~ Azoles are hepatotoxic. | Ototoxic ~ No; hepatotoxic. | Causes hypoglycaemia ~ No; hepatotoxic.

## Amphotericin B (liposomal)
use: Severe systemic fungal infection, cryptococcal meningitis {antifungal}
how: Binds ergosterol → pores in fungal membrane
howx: Binds cholesterol → pores in fungal membrane ~ It binds ergosterol (fungal); binding cholesterol is why it's toxic to human cells. | Binds ergosterol → blocks fungal protein synthesis ~ It punches pores in the membrane. | Binds fungal cell-wall chitin → lysis ~ It binds membrane ergosterol, forming pores.
se: Nephrotoxicity; Hypokalaemia; Hypomagnesaemia; Infusion reactions (fever, rigors)
sewhy: It binds sterols in renal tubular cell membranes, making them leaky, so potassium and magnesium are lost and kidney function falls; infusion releases cytokines (fever, rigors).
cau: Renal impairment {ckd} :: Nephrotoxic; use liposomal form and monitor U&E || Hepatotoxic; use the conventional form and monitor LFTs ~ It's nephrotoxic; the liposomal form is gentler. | Renally cleared; double the dosing interval ~ The issue is nephrotoxicity. | Nephrotoxic; use the conventional form and monitor U&E ~ The liposomal form is less nephrotoxic.

## Antiretrovirals | tenofovir + emtricitabine + dolutegravir, abacavir
use: HIV: start at diagnosis {hiv-rx}; PrEP and PEP (tenofovir/emtricitabine) {hiv}
how: Block reverse transcriptase (NRTIs) and integrase (dolutegravir)
howx: Block protease (NRTIs) and reverse transcriptase (dolutegravir) ~ NRTIs block reverse transcriptase; dolutegravir blocks integrase. | Block viral entry (NRTIs) and neuraminidase (dolutegravir) ~ NRTIs block reverse transcriptase; dolutegravir blocks integrase. | Block reverse transcriptase (dolutegravir) and integrase (NRTIs) ~ Swapped: NRTIs block reverse transcriptase; dolutegravir blocks integrase.
se: Tenofovir DF: kidney damage, bone loss; Abacavir: hypersensitivity; Integrase inhibitors: weight gain, insomnia
sewhy: Tenofovir DF accumulates in proximal tubule cells (kidney damage, bone loss), abacavir triggers HLA-B*57:01-linked hypersensitivity, and integrase inhibitors such as dolutegravir cause weight gain and sleep disturbance.
ci: Abacavir with HLA-B 57:01 {hiv-rx} :: High risk of fatal hypersensitivity: test first || High risk of liver failure: check LFTs first ~ HLA-B*57:01 predicts abacavir hypersensitivity; test before starting. | High risk of resistance: genotype the virus first ~ It's a host gene predicting hypersensitivity. | High risk of kidney stones: check the urine first ~ No; fatal hypersensitivity.
ci: Tenofovir DF in renal impairment {ckd} :: Proximal tubulopathy; use tenofovir alafenamide || Distal tubular acidosis; use tenofovir DF at double dose ~ It damages the proximal tubule; switch to tenofovir alafenamide (TAF). | Glomerulonephritis; stop all antiretrovirals ~ No; proximal tubulopathy, so switch to TAF. | Kidney stones; increase fluids ~ Not stones; proximal tubulopathy, so use TAF.
cau: With antacids, iron, calcium (dolutegravir) {interactions} :: Chelation stops absorption || Antacids speed its excretion ~ Polyvalent cations bind dolutegravir in the gut (chelation). | Raised pH breaks the drug down ~ No; chelation. | Antacids boost its absorption → toxicity ~ No; they reduce absorption.

## Primaquine
use: Eradicate liver hypnozoites in P. vivax / P. ovale malaria {malaria}
how: Oxidative damage to parasite liver stages
howx: Oxidative damage to parasite blood stages only ~ Primaquine's key use is killing liver stages (hypnozoites). | Blocks parasite haem detoxification in red cells ~ That's chloroquine; primaquine attacks liver stages. | Blocks parasite entry into red cells ~ No; oxidative damage to liver stages.
se: GI upset; Haemolysis; Methaemoglobinaemia
sewhy: GI upset is common (take with food). Primaquine causes oxidative stress in red cells, so people with G6PD deficiency can't protect themselves and haemolyse; it can also oxidise haemoglobin to methaemoglobin.
ci: G6PD deficiency {g6pd} :: Oxidative stress → severe haemolysis: test G6PD first || Oxidative stress → liver failure: check LFTs first ~ The danger is haemolysis; test G6PD. | Antibody-mediated haemolysis: give steroids first ~ It's oxidative, not antibody-mediated. | Oxidative stress → methaemoglobinaemia only: no test needed ~ Severe haemolysis is the danger; test G6PD first.
ci: Pregnancy {pregnancy} :: Fetal G6PD status unknown → haemolysis || Fetal liver can't activate it, so no effect ~ The concern is fetal haemolysis (unknown G6PD status). | Causes preterm labour ~ No; the fetus may be G6PD deficient. | Maternal G6PD status unknown → miscarriage ~ It's the fetus's unknown status that matters.

# neuro | Mental health & neurology

## SSRIs | sertraline, citalopram, fluoxetine
use: Depression {antidep}; Anxiety, GAD, OCD, PTSD {anxiety}; Depression after MI (sertraline) {postmi-dep}
how: Block serotonin reuptake (SERT)
howx: Block serotonin 5-HT2A receptors ~ They block the reuptake transporter (SERT), raising synaptic serotonin. | Stimulate serotonin release (5-HT1A) ~ They block reuptake. | Block dopamine reuptake (DAT) ~ That's bupropion-like; SSRIs block SERT.
se: Nausea, GI upset; Headache; Sexual dysfunction; Hyponatraemia (elderly); ↑ bleeding risk; Early agitation and suicidality (<25); QT prolongation (citalopram); Discontinuation symptoms
sewhy: Serotonin acts in the gut (nausea), brain (headache, early agitation and, in under-25s, more suicidal thoughts) and sexual pathways (dysfunction). Platelets take up serotonin to clump, so bleeding rises, especially with NSAIDs. SIADH lowers sodium, mainly in older people; citalopram prolongs QT; and stopping suddenly causes discontinuation symptoms (dizziness, irritability, "brain zaps").
ci: Mania {bipolar} :: Can trigger a manic switch || Can trigger catatonia ~ The risk is switching into mania. | Lowers lithium levels ~ No; it can trigger a manic switch. | Can trigger psychotic depression ~ No; a manic switch.
ci: With MAOIs or within 2 weeks (5 for fluoxetine) {antidep} :: Serotonin syndrome || Malignant hyperthermia ~ That comes from anaesthetic agents; SSRIs with MAOIs cause serotonin syndrome. | Lithium toxicity ~ No; serotonin syndrome. | Anticholinergic syndrome ~ No; serotonin syndrome.
ci: Long QT (citalopram, escitalopram) {arrhythmia} :: Dose-dependent QT prolongation || Dose-dependent PR shortening ~ Citalopram prolongs QT, dose-dependently. | Dose-dependent bradycardia only ~ The risk is QT prolongation. | Dose-dependent coronary spasm ~ No; QT prolongation.
cau: With NSAIDs or anticoagulants {pud} :: ↑ GI bleeding; add a PPI || ↑ serotonin syndrome; stop the NSAID ~ NSAIDs don't add serotonin; the risk is GI bleeding. | ↑ renal failure; check U&E weekly ~ The concern is GI bleeding. | ↓ anticoagulant effect; raise the warfarin dose ~ Bleeding rises; add a PPI.
cau: Under 25 {selfharm} :: Review within 1 week for suicidality || Review within 6 months for weight gain ~ Under-25s need review within a week for suicidal thoughts. | Never prescribe under 25 ~ They can be used, with early review for suicidality. | Review within 1 week for serotonin syndrome ~ The early review is for suicidality.

## SNRIs | venlafaxine, duloxetine
use: Depression {antidep}; GAD {anxiety}; Neuropathic pain (duloxetine) {neuropathy}
how: Block serotonin and noradrenaline reuptake
howx: Block serotonin and dopamine reuptake ~ SNRIs block serotonin and noradrenaline reuptake. | Block serotonin and noradrenaline receptors ~ They block reuptake, raising levels; blocking receptors would do the opposite. | Release serotonin and noradrenaline from vesicles ~ That's amphetamine-like; SNRIs block reuptake.
se: Nausea; Headache; Sexual dysfunction; Hyponatraemia; ↑ bleeding risk; Raised BP (venlafaxine); Sweating; Severe discontinuation symptoms
sewhy: SNRIs block serotonin reuptake like SSRIs, so they share the SSRI effects: nausea, headache, sexual dysfunction, hyponatraemia and bleeding. Raising noradrenaline as well increases BP and sweating, and venlafaxine's short half-life makes discontinuation symptoms especially severe.
ci: Uncontrolled hypertension {htn} :: Noradrenergic effect raises BP || Serotonergic effect lowers BP ~ The noradrenaline effect raises BP. | Fluid retention raises BP ~ No; the noradrenergic effect raises BP. | Renal artery spasm raises BP ~ No; the noradrenergic effect.
ci: With MAOIs {antidep} :: Serotonin syndrome || Neuroleptic malignant syndrome ~ That's antipsychotics; SNRIs with MAOIs cause serotonin syndrome. | Lithium toxicity ~ No; serotonin syndrome. | Cholinergic crisis ~ No; serotonin syndrome.
ci: High arrhythmia risk, recent MI (venlafaxine) {postmi-dep} :: Pro-arrhythmic and raises BP || Negatively inotropic and lowers BP ~ Venlafaxine is pro-arrhythmic and raises BP. | Causes coronary vasospasm ~ Not the reason; pro-arrhythmic and raises BP. | Raises cholesterol ~ No; pro-arrhythmic and raises BP.

## Mirtazapine
use: Depression (useful with insomnia, poor appetite) {antidep}
how: α2 antagonist (↑ NA and 5-HT release) and H1 antagonist
howx: α2 agonist (↓ NA release) and H1 agonist ~ It blocks α2 autoreceptors, increasing release, and blocks H1. | α1 antagonist (↓ BP) and D2 antagonist ~ It blocks α2 (and H1). | 5-HT3 agonist (↑ 5-HT release) and H2 antagonist ~ It's an α2 antagonist and H1 antagonist.
se: Sedation; Increased appetite, weight gain; Dry mouth; Agranulocytosis (rare)
sewhy: It blocks H1 receptors strongly (sedation, appetite, weight gain), most noticeably at low doses, and dry mouth is common. It blocks rather than stimulates 5-HT2 and 5-HT3 receptors, so it causes less sexual dysfunction and nausea than SSRIs. Rarely it causes agranulocytosis (report a sore throat or fever).
ci: With MAOIs {antidep} :: Serotonin syndrome || Agranulocytosis ~ Rare with mirtazapine alone; with MAOIs the risk is serotonin syndrome. | Anticholinergic syndrome ~ No; serotonin syndrome. | Malignant hyperthermia ~ No; serotonin syndrome.
cau: Obesity, diabetes {obesity} :: Weight gain || Weight loss ~ Mirtazapine causes weight gain (H1 block). | Hair loss ~ No; weight gain. | Hyponatraemia ~ Possible, but the concern here is weight gain.

## Tricyclic antidepressants | amitriptyline, lofepramine
use: Neuropathic pain {neuropathy}; Migraine prophylaxis {migraine}; IBS (low dose) {ibs-rx}; Depression (rarely now) {antidep}
how: Block serotonin and noradrenaline reuptake; also antimuscarinic, antihistamine, α1-blocking
howx: Block serotonin and dopamine reuptake; also cholinergic, antihistamine, β1-blocking ~ They block 5-HT/NA reuptake and are antimuscarinic and α1-blocking. | Block serotonin and noradrenaline release; also muscarinic and α1 agonists ~ They block reuptake, and block (not stimulate) muscarinic and α1 receptors. | Open K⁺ channels in neurons; also antimuscarinic and antihistamine ~ Their antidepressant action is 5-HT/NA reuptake block.
se: Dry mouth, constipation, urinary retention, blurred vision; Sedation; Postural hypotension; Weight gain; QT prolongation, arrhythmias; Lethal in overdose
sewhy: TCAs block muscarinic (dry mouth, constipation, retention), H1 (sedation, weight gain), α1 (postural hypotension) and cardiac sodium channels (QRS widening, arrhythmias), which is why overdose is lethal.
ci: Recent MI {postmi-dep} :: Pro-arrhythmic || Hypertensive ~ They're pro-arrhythmic (and lower BP through α1 block). | Prothrombotic ~ No; pro-arrhythmic. | Negatively chronotropic ~ They speed the heart and are pro-arrhythmic.
ci: Heart block or arrhythmias {heartblock} :: Na⁺-channel block widens QRS || K⁺-channel opening shortens QT ~ They block Na⁺ channels, widening QRS. | Ca²⁺-channel block slows the SA node ~ The key effect is Na⁺-channel block (wide QRS). | Na⁺-channel opening narrows QRS ~ Block, not opening; QRS widens.
ci: Mania {bipolar} :: Can trigger a manic switch || Can trigger a seizure ~ Possible in overdose, but the concern in mania is a manic switch. | Lowers lithium levels ~ No; a manic switch. | Can trigger catatonia ~ No; a manic switch.
cau: Suicide risk {selfharm} :: Dangerous in overdose (seizures, broad QRS) || Safe in overdose (mild sedation only) ~ TCAs are very dangerous in overdose. | Dangerous in overdose (liver failure, jaundice) ~ TCA overdose causes seizures and broad-QRS arrhythmias. | Dangerous in overdose (hypoglycaemia, coma) ~ No; seizures and broad QRS.
cau: Angle-closure glaucoma, urinary retention, BPH {retention} :: Antimuscarinic effects || Antihistamine effects ~ The issue is antimuscarinic effects. | Serotonergic effects ~ No; antimuscarinic. | Cholinergic effects ~ They're anticholinergic.
cau: Elderly {elderly} :: Falls and confusion || Weight loss and insomnia ~ TCAs cause sedation, postural hypotension and confusion, so falls. | Hypertension and tremor ~ No; falls and confusion. | Diarrhoea and dehydration ~ They constipate; falls and confusion.

## MAOIs | phenelzine
use: Treatment-resistant depression (specialist) {antidep}
how: Block monoamine oxidase → ↑ serotonin, noradrenaline and dopamine
howx: Activate monoamine oxidase → ↓ serotonin, noradrenaline and dopamine ~ They block MAO, raising monoamines. | Block COMT → ↑ dopamine only ~ That's entacapone; MAOIs block monoamine oxidase. | Block monoamine oxidase → ↑ acetylcholine and GABA ~ MAO breaks down monoamines (5-HT, NA, dopamine).
se: Postural hypotension; Hypertensive crisis with tyramine; Serotonin syndrome (with other serotonergic drugs); Insomnia
sewhy: MAO normally breaks down tyramine from food; blocking it lets tyramine release stored noradrenaline (hypertensive crisis), and combining with SSRIs, SNRIs, triptans or tramadol causes serotonin syndrome. Long-term MAO inhibition paradoxically causes postural hypotension (false transmitters replace noradrenaline), and raised monoamines disturb sleep.
ci: With SSRIs, SNRIs, TCAs, triptans or tramadol {antidep} :: Serotonin syndrome || Anticholinergic syndrome ~ No; serotonin syndrome. | Neuroleptic malignant syndrome ~ That's antipsychotics; here it's serotonin syndrome. | Malignant hyperthermia ~ No; serotonin syndrome.
ci: Tyramine-rich foods (mature cheese, cured meat) {interactions} :: Unmetabolised tyramine → hypertensive crisis || Unmetabolised tyramine → hypotensive collapse ~ Tyramine releases noradrenaline, causing a hypertensive crisis. | Tyramine blocks the MAOI → depression relapse ~ No; unmetabolised tyramine causes a hypertensive crisis. | Unmetabolised histamine → anaphylaxis ~ The culprit is tyramine (noradrenaline release → hypertensive crisis).
ci: Phaeochromocytoma {htn} :: Hypertensive crisis || Hypoglycaemic crisis ~ Extra catecholamines → hypertensive crisis. | Adrenal crisis ~ No; hypertensive crisis. | Thyroid storm ~ No; hypertensive crisis.

## Lithium
use: Bipolar disorder (prophylaxis and mania) {bipolar}; Augmenting antidepressants {antidep}
how: Not fully understood (inositol depletion, GSK-3 inhibition); narrow range 0.4–1.0 mmol/L
howx: Blocks D2 receptors; wide range 2–4 mmol/L ~ Its mechanism isn't fully known (inositol depletion, GSK-3), and the range is narrow: 0.4–1.0. | Enhances GABA-A receptors; narrow range 1.5–3.0 mmol/L ~ The target is 0.4–1.0 mmol/L; above 1.5 is toxic. | Blocks serotonin reuptake; no level monitoring needed ~ Lithium needs regular levels (0.4–1.0 mmol/L).
se: Fine tremor; Polyuria (nephrogenic DI); Hypothyroidism; Hypercalcaemia (hyperparathyroidism); Weight gain; Renal impairment; Toxicity: coarse tremor, ataxia, confusion, vomiting, seizures
sewhy: Fine tremor and weight gain are common. Lithium blocks ADH action in the collecting duct (polyuria, nephrogenic DI), reduces thyroid hormone release (hypothyroidism), raises parathyroid hormone (high calcium) and with long use can reduce kidney function, hence 6-monthly kidney, thyroid and calcium checks. The range is narrow, so dehydration or drugs that cut its clearance (NSAIDs, ACE inhibitors, thiazides) cause toxicity.
ci: Significant renal impairment {ckd} :: Renally cleared → toxicity || Hepatically cleared → toxicity ~ Lithium is cleared by the kidneys. | Renally cleared → subtherapeutic levels ~ It accumulates, causing toxicity. | Directly causes hyperkalaemia ~ No; it accumulates.
ci: Untreated hypothyroidism {thyroid} :: Lithium causes hypothyroidism || Lithium causes hyperthyroidism ~ It causes hypothyroidism (and goitre). | Thyroxine blocks lithium absorption ~ No; lithium itself causes hypothyroidism. | Hypothyroidism speeds lithium clearance ~ No; lithium worsens hypothyroidism.
ci: Cardiac disease (Brugada, sinus node dysfunction) {arrhythmia} :: Conduction effects || Coronary vasospasm ~ Lithium affects cardiac conduction (sinus node, Brugada). | Cardiomyopathy ~ No; conduction effects. | Valve calcification ~ No; conduction effects.
ci: Addison's disease or low-sodium states {adrenal} :: Sodium depletion → more lithium reabsorbed → toxicity || Sodium excess → more lithium excreted → relapse ~ Low sodium makes the kidney hold lithium → toxicity. | Cortisol deficiency → lithium can't be absorbed ~ No; sodium depletion raises lithium reabsorption. | Sodium depletion → less lithium reabsorbed → relapse ~ More lithium is reabsorbed with sodium, raising levels.
cau: First trimester of pregnancy {pregnancy} :: Ebstein's anomaly || Tetralogy of Fallot ~ Lithium is linked to Ebstein's anomaly (tricuspid valve). | Transposition of the great arteries ~ No; Ebstein's anomaly. | Patent ductus arteriosus ~ No; Ebstein's anomaly.
cau: With NSAIDs, ACE inhibitors/ARBs, thiazides {interactions} :: Reduce lithium clearance → toxicity || Increase lithium clearance → relapse ~ They reduce clearance, raising levels. | Block lithium absorption → relapse ~ No; levels rise. | Cause additive hypothyroidism ~ No; reduced clearance → toxicity.

## Antipsychotics | haloperidol, risperidone, olanzapine, quetiapine, clozapine
use: Schizophrenia and psychosis {psychosis}; Mania {bipolar}; Delirium (short term, low dose) {dementia-rx}; Severe BPSD (risperidone) {dementia-rx}
how: Block D2 receptors (atypicals also block 5-HT2A)
howx: Stimulate D2 receptors (atypicals also stimulate 5-HT2A) ~ They block D2 (and atypicals block 5-HT2A). | Block D1 receptors (atypicals also block GABA-A) ~ The key target is D2. | Block dopamine reuptake (atypicals also block serotonin reuptake) ~ They block D2 receptors.
se: Extrapyramidal effects (typicals); Raised prolactin; Weight gain and metabolic syndrome (olanzapine, clozapine); Sedation; QT prolongation; NMS; ↑ stroke and death in dementia; Clozapine: agranulocytosis, myocarditis, constipation
sewhy: D2 blockade in the basal ganglia causes extrapyramidal effects (dystonia, parkinsonism, akathisia, tardive dyskinesia; mainly typicals) and in the pituitary raises prolactin. H1, muscarinic and α1 blockade cause sedation, weight gain and metabolic syndrome (worst with olanzapine and clozapine). Several prolong QT, NMS (rigidity, fever, high CK) is a rare emergency, and in dementia they raise stroke and death risk. Clozapine adds agranulocytosis, myocarditis and severe constipation.
ci: Dementia with Lewy bodies, Parkinson's disease {dementia} :: Severe neuroleptic sensitivity: rigidity, falls, death || Mild sedation only: safe at normal doses ~ People with DLB can have severe, even fatal, sensitivity. | Severe hallucinations: worse psychosis ~ Not worse psychosis; severe rigidity, falls and death. | Severe hypertension: stroke ~ No; severe neuroleptic sensitivity.
ci: Long QT or recent MI (especially haloperidol) {arrhythmia} :: Torsades risk || Heart block risk ~ QT prolongation → torsades. | Bradycardia risk ~ Torsades. | Myocarditis risk ~ Myocarditis is a clozapine risk; here it's torsades.
ci: Previous neuroleptic malignant syndrome {hyperthermia} :: Recurrence can be fatal || Recurrence is always mild ~ Recurrence can be fatal. | It causes permanent tardive dyskinesia ~ No; NMS recurrence can be fatal. | It triggers agranulocytosis on re-exposure ~ No; NMS can recur and be fatal.
cau: Dementia {dementia-rx} :: ↑ stroke and death: lowest dose, review at 6 weeks || ↑ falls only: no review needed ~ They raise stroke and death risk; use the lowest dose and review at 6 weeks. | ↑ stroke and death: double the dose, review at 6 months ~ Lowest dose, review at 6 weeks. | ↑ Alzheimer's progression: stop at once ~ The risk is stroke and death; review rather than stopping abruptly.

## Benzodiazepines | diazepam, lorazepam, chlordiazepoxide, midazolam
use: Status epilepticus {aed}; Alcohol withdrawal (chlordiazepoxide) {alcohol}; Severe anxiety (2–4 weeks max) {anxiety}; Agitation, rapid tranquillisation {psychosis}
how: Enhance GABA-A receptor (↑ Cl⁻ channel opening frequency)
howx: Enhance GABA-A receptor (↑ Cl⁻ channel opening duration) ~ Longer opening is barbiturates; benzodiazepines increase opening frequency. | Block GABA-A receptor (↓ Cl⁻ channel opening) ~ They enhance GABA-A. | Activate GABA-B receptor (↑ K⁺ efflux) ~ That's baclofen; benzodiazepines act on GABA-A.
se: Drowsiness; Falls, confusion (elderly); Respiratory depression; Dependence and tolerance; Withdrawal seizures
sewhy: Enhancing GABA depresses the CNS (drowsiness, falls, respiratory depression, especially with opioids or alcohol); receptors adapt, so dependence develops and abrupt withdrawal can cause seizures.
ci: Respiratory depression or type 2 respiratory failure {hypovent} :: Further suppresses breathing || Causes bronchospasm ~ They suppress breathing. | Increases CO₂ sensitivity ~ They blunt breathing. | Thickens airway secretions ~ No; they suppress breathing.
ci: Obstructive sleep apnoea {resp-failure} :: Relaxes upper airway muscles || Tightens upper airway muscles ~ They relax them, worsening obstruction. | Increases airway secretions ~ No; muscle relaxation. | Raises BP during sleep ~ No; relaxes upper airway muscles.
ci: Myasthenia gravis {myasthenia} :: Muscle relaxation worsens weakness || Cholinergic excess worsens weakness ~ Their muscle-relaxant effect worsens weakness. | Destroys ACh receptors ~ No; muscle relaxation worsens weakness. | Lowers pyridostigmine levels ~ No; muscle relaxation.
cau: Severe liver disease {liver} :: Can precipitate hepatic encephalopathy (lorazepam safer) || Directly hepatotoxic (diazepam safer) ~ They precipitate encephalopathy; lorazepam (no active metabolites) is safer. | Can precipitate variceal bleeding (midazolam safer) ~ No; hepatic encephalopathy. | Can precipitate hepatic encephalopathy (diazepam safer) ~ Diazepam has long-acting metabolites; lorazepam is safer.
cau: With opioids {hypovent} :: Combined respiratory depression || Combined hypotension only ~ The main danger is respiratory depression. | Combined seizure risk ~ No; respiratory depression. | Combined liver toxicity ~ No; respiratory depression.
cau: Elderly {elderly} :: Falls and delirium || Hypertension and tremor ~ No; falls and delirium. | Weight gain and diabetes ~ No; falls and delirium. | Diarrhoea and dehydration ~ No; falls and delirium.

## Acetylcholinesterase inhibitors | donepezil, rivastigmine, galantamine
use: Mild–moderate Alzheimer's {dementia-rx}; Dementia with Lewy bodies, Parkinson's dementia {dementia}
how: ↑ synaptic acetylcholine
howx: ↓ synaptic acetylcholine ~ They block its breakdown, raising synaptic ACh. | ↑ synaptic dopamine ~ No; acetylcholine. | ↑ synaptic GABA ~ No; acetylcholine.
se: Nausea, diarrhoea; Bradycardia, heart block, syncope; Vivid dreams, insomnia; Urinary incontinence
sewhy: More acetylcholine in the gut (nausea, diarrhoea), at the heart's SA and AV nodes (bradycardia, heart block, syncope), in the bladder (incontinence) and in the brain (vivid dreams, insomnia; give donepezil in the morning if so).
ci: Sick sinus syndrome, heart block, bradycardia {heartblock} :: ↑ vagal tone → syncope || ↓ vagal tone → tachycardia ~ More ACh raises vagal tone, slowing the heart. | ↑ sympathetic tone → arrhythmias ~ No; vagal tone rises. | QT shortening → VF ~ No; ↑ vagal tone → bradycardia and syncope.
cau: Asthma or COPD {asthma} :: Cholinergic bronchoconstriction || Anticholinergic mucus thickening ~ They're cholinergic, constricting airways. | Histamine-driven bronchoconstriction ~ No; cholinergic. | Adrenergic airway oedema ~ No; cholinergic bronchoconstriction.
cau: Peptic ulcer {pud} :: ↑ gastric acid || ↓ gastric acid ~ Cholinergic effects raise acid. | ↑ H. pylori growth ~ No; ↑ gastric acid. | ↓ platelet function ~ No; ↑ gastric acid.

## Memantine
use: Moderate–severe Alzheimer's {dementia-rx}
how: NMDA receptor antagonist (↓ glutamate excitotoxicity)
howx: NMDA receptor agonist (↑ glutamate signalling) ~ It blocks NMDA receptors. | GABA-B agonist (↓ glutamate release) ~ It's an NMDA antagonist. | Dopamine agonist (↑ frontal dopamine) ~ It's an NMDA antagonist.
se: Dizziness; Headache; Constipation; Hypertension
sewhy: Partial NMDA blockade is well tolerated; dizziness, headache, constipation and raised BP are the main effects.
cau: Epilepsy {epilepsy} :: May lower seizure threshold || May raise seizure threshold ~ It may lower it. | Raises antiepileptic levels ~ No; it may lower the seizure threshold. | Causes hyponatraemic seizures ~ No; it lowers the threshold.
cau: Severe renal impairment {ckd} :: Reduce dose || Double the dose ~ It's renally cleared: reduce. | No change needed ~ Reduce the dose. | Give it intravenously instead ~ No; reduce the dose.

## Triptans | sumatriptan
use: Acute migraine {migraine}; Cluster headache (SC or nasal) {migraine}
how: 5-HT1B/1D agonist → cranial vasoconstriction, ↓ CGRP release
howx: 5-HT1B/1D antagonist → cranial vasodilation, ↑ CGRP release ~ They're agonists: cranial vasoconstriction and less CGRP. | CGRP receptor antibody → blocks cranial vasodilation ~ That's a migraine preventer (e.g. erenumab); triptans are 5-HT1B/1D agonists. | Ergot alkaloid → generalised vasoconstriction ~ Triptans are selective 5-HT1B/1D agonists, not ergots.
se: Tingling; Chest tightness; Flushing; Dizziness
sewhy: 5-HT1B/1D agonism constricts cranial and, to a lesser extent, coronary vessels (chest tightness), and causes tingling, flushing and dizziness; avoid in coronary disease.
ci: Ischaemic heart disease, coronary vasospasm, previous MI {acs} :: 5-HT1B constricts coronary arteries || 5-HT1D dilates coronary arteries ~ 5-HT1B receptors constrict coronaries. | 5-HT1B raises heart rate ~ The issue is coronary constriction. | Triptans raise cholesterol ~ No; coronary vasoconstriction.
ci: Uncontrolled hypertension {htn} :: Vasoconstriction raises BP || Vasodilation lowers BP ~ They constrict vessels, raising BP. | Fluid retention raises BP ~ No; vasoconstriction. | Renin release raises BP ~ No; vasoconstriction.
ci: Previous stroke/TIA or PAD {stroke} :: Vasoconstriction → ischaemia || Vasodilation → haemorrhage ~ They constrict vessels, risking ischaemia. | Platelet activation → clots ~ No; vasoconstriction. | Hypotension → ischaemia ~ They raise BP; vasoconstriction causes ischaemia.
cau: With SSRIs or MAOIs {antidep} :: Serotonin syndrome || Anticholinergic syndrome ~ No; serotonin syndrome. | Neuroleptic malignant syndrome ~ No; serotonin syndrome. | Lithium toxicity ~ No; serotonin syndrome.

## Sodium valproate
use: Generalised epilepsy {aed}; Bipolar disorder {bipolar}
how: ↑ GABA, blocks Na⁺ and T-type Ca²⁺ channels
howx: ↓ GABA, opens Na⁺ and L-type Ca²⁺ channels ~ It boosts GABA and blocks Na⁺ and T-type Ca²⁺ channels. | Enhances glycine receptors in the spinal cord ~ It raises GABA and blocks Na⁺ and T-type Ca²⁺ channels. | ↑ glutamate, blocks K⁺ channels ~ It increases GABA, not glutamate.
se: Weight gain; Tremor; Hair loss; Hepatotoxicity; Pancreatitis; Thrombocytopenia; Teratogenic (neural tube defects, developmental delay)
sewhy: Valproate causes weight gain, tremor and hair thinning; it can cause idiosyncratic liver failure and pancreatitis and lowers platelets. It's highly teratogenic (about 10% major malformations and 30–40% neurodevelopmental problems), so it needs the Pregnancy Prevention Programme, and nobody under 55 (man or woman) starts it unless two specialists agree (MHRA 2024).
ci: Women and girls who could become pregnant (unless on Pregnancy Prevention Programme) {aed} :: ~10% major malformations (neural tube defects) and ~30–40% neurodevelopmental problems || ~1% minor malformations (skin tags) and no neurodevelopmental effects ~ Valproate is highly teratogenic: ~10% malformations and 30–40% neurodevelopmental problems. | ~10% major malformations (cardiac only) and no neurodevelopmental effects ~ Neural tube defects are typical, and 30–40% have neurodevelopmental problems. | ~50% miscarriage, but no malformations in survivors ~ The main risks are malformations and neurodevelopmental problems.
ci: Liver disease {liver} :: Hepatotoxic || Nephrotoxic ~ Valproate is hepatotoxic. | Causes hypoglycaemia ~ No; hepatotoxic. | Ototoxic ~ No; hepatotoxic.
ci: With carbapenems {interactions} :: Valproate levels collapse → seizures || Valproate levels soar → liver failure ~ They fall sharply. | Carbapenem levels fall → treatment failure ~ Valproate levels collapse. | Combined marrow suppression ~ No; valproate levels collapse.

## Carbamazepine
use: Focal epilepsy {aed}; Trigeminal neuralgia {neuropathy}
how: Blocks voltage-gated Na⁺ channels
howx: Opens voltage-gated Na⁺ channels ~ It blocks them. | Blocks T-type Ca²⁺ channels ~ That's ethosuximide; carbamazepine blocks Na⁺ channels. | Blocks voltage-gated K⁺ channels ~ It blocks Na⁺ channels.
se: Hyponatraemia (SIADH); Rash, SJS/TEN; Diplopia, dizziness, ataxia; Leucopenia; Enzyme induction (pill, warfarin fail); Teratogenic
sewhy: It enhances ADH action (SIADH, low sodium), causes HLA-B*15:02-linked severe skin reactions (SJS/TEN), affects the cerebellum and vestibular system (diplopia, dizziness, ataxia) and can lower white cells. It induces liver enzymes, so the combined pill and warfarin fail, and it's teratogenic.
ci: AV conduction abnormalities {heartblock} :: Slows cardiac conduction || Speeds cardiac conduction ~ It slows it. | Causes coronary vasospasm ~ No; it slows conduction. | Raises potassium ~ No; it slows conduction.
ci: HLA-B 15:02 positive (Han Chinese, Thai) {skin-reaction} :: High risk of SJS/TEN: test first || High risk of liver failure: test first ~ HLA-B*15:02 predicts SJS/TEN. | High risk of agranulocytosis: check the FBC first ~ The HLA risk is SJS/TEN. | Low risk of side effects: no test needed ~ High SJS/TEN risk; test first.
ci: Absence or myoclonic seizures {epilepsy} :: Makes them worse || Makes them better ~ Carbamazepine can worsen absence and myoclonic seizures. | Has no effect on them ~ It worsens them. | Only works at double dose ~ It worsens them.
cau: Combined pill, warfarin {interactions} :: Enzyme induction → reduced effect || Enzyme inhibition → toxicity ~ Carbamazepine induces enzymes, reducing their effect. | Chelation → reduced absorption ~ No; enzyme induction. | Protein binding → increased effect ~ No; enzyme induction reduces their effect.

## Lamotrigine and levetiracetam
use: Epilepsy (both are safer choices in pregnancy) {aed}
how: Lamotrigine: Na⁺ channel block; levetiracetam: SV2A binding
howx: Lamotrigine: SV2A binding; levetiracetam: Na⁺ channel block ~ Swapped: lamotrigine blocks Na⁺ channels; levetiracetam binds SV2A. | Lamotrigine: GABA-A enhancement; levetiracetam: T-type Ca²⁺ block ~ Lamotrigine blocks Na⁺ channels; levetiracetam binds SV2A. | Lamotrigine: carbonic anhydrase inhibition; levetiracetam: NMDA antagonism ~ Lamotrigine: Na⁺ channels; levetiracetam: SV2A.
se: Lamotrigine: rash, SJS (titrate slowly); Levetiracetam: irritability, low mood, aggression, rarely psychosis
sewhy: Lamotrigine can cause serious rashes (SJS), especially with fast dose increases or with valproate, which doubles its levels. Levetiracetam commonly causes irritability and low mood and, rarely, psychosis.
cau: Lamotrigine with valproate {aed} :: Valproate doubles lamotrigine levels → rash risk || Valproate halves lamotrigine levels → seizures ~ Valproate inhibits its metabolism, doubling levels. | Lamotrigine doubles valproate levels → liver failure ~ It's lamotrigine levels that rise. | Valproate doubles lamotrigine levels → kidney stones ~ The danger is rash (SJS).
cau: Levetiracetam with depression {depression} :: Can worsen mood || Can improve mood ~ It can worsen mood (irritability, depression). | Lowers antidepressant levels ~ No interaction; it can worsen mood. | Causes weight gain ~ No; it can worsen mood.

## Phenytoin
use: Status epilepticus (IV) {aed}
how: Blocks Na⁺ channels; zero-order kinetics at therapeutic levels
howx: Blocks Na⁺ channels; first-order kinetics at therapeutic levels ~ Its metabolism saturates, so kinetics turn zero-order: small dose rises cause big level jumps. | Opens Cl⁻ channels; first-order kinetics ~ It blocks Na⁺ channels, with zero-order kinetics. | Blocks Ca²⁺ channels; zero-order kinetics only in overdose ~ Na⁺ channel block, and zero-order within the therapeutic range.
se: Gum hypertrophy; Hirsutism, coarse features; Ataxia, nystagmus; Rash, SJS/TEN; Folate deficiency (megaloblastic anaemia); Enzyme induction; Teratogenic (fetal hydantoin syndrome); Arrhythmias and hypotension (IV)
sewhy: Phenytoin stimulates fibroblasts (gum overgrowth, coarse features, hirsutism) and causes cerebellar signs as levels rise; zero-order kinetics mean a small dose increase can cause a big rise. Like carbamazepine it induces liver enzymes and can cause SJS/TEN; it lowers folate (megaloblastic anaemia) and is teratogenic. Given IV, it depresses cardiac conduction.
ci: Sinus bradycardia or heart block (IV) {heartblock} :: Depresses cardiac conduction || Speeds cardiac conduction ~ It depresses conduction. | Causes coronary vasospasm ~ No; it depresses conduction. | Raises potassium ~ No; it depresses conduction.
cau: Pregnancy {pregnancy} :: Fetal hydantoin syndrome || Fetal alcohol syndrome ~ Phenytoin causes fetal hydantoin syndrome. | Fetal warfarin syndrome ~ No; fetal hydantoin syndrome. | Fetal valproate syndrome ~ No; hydantoin syndrome.

## Levodopa | co-careldopa, co-beneldopa
use: Parkinson's disease motor symptoms {pd-rx}
how: Dopamine precursor; carbidopa/benserazide stop peripheral breakdown
howx: Dopamine agonist; carbidopa/benserazide boost central breakdown ~ It's a precursor; the add-ons stop peripheral conversion. | Dopamine precursor; carbidopa/benserazide stop central breakdown ~ They act peripherally (they don't cross the BBB). | MAO-B inhibitor; carbidopa/benserazide block COMT ~ Levodopa is a dopamine precursor; carbidopa blocks peripheral dopa decarboxylase.
se: Nausea; Postural hypotension; Dyskinesia; On–off fluctuations; Hallucinations, confusion
sewhy: Dopamine outside the brain causes nausea and postural hypotension; fluctuating levels cause dyskinesia and on–off swings; excess dopamine in limbic areas causes hallucinations.
ci: Angle-closure glaucoma {glaucoma} :: Mydriasis can block drainage || Miosis can block drainage ~ Levodopa can dilate the pupil (mydriasis). | Raises aqueous production ~ No; mydriasis blocks drainage. | Causes retinal detachment ~ No; mydriasis.
ci: With non-selective MAOIs {interactions} :: Hypertensive crisis || Hypotensive collapse ~ MAOIs stop dopamine and NA breakdown → hypertensive crisis. | Neuroleptic malignant syndrome ~ No; hypertensive crisis. | Heart block ~ No; hypertensive crisis.
ci: Stopping abruptly or missing doses {pd-rx} :: Severe rigidity and hyperthermia (like NMS); time-critical medicine || Rebound dyskinesia; safe to miss a few doses ~ Missed doses risk rigidity and hyperthermia; give on time. | Severe hypotension; restart at half dose ~ The risk is NMS-like rigidity and hyperthermia. | Withdrawal seizures; give a benzodiazepine ~ No; parkinsonism–hyperpyrexia (NMS-like).
cau: Psychosis {psychosis} :: Dopamine worsens psychosis || Dopamine improves psychosis ~ It worsens it. | Serotonin worsens psychosis ~ The issue is extra dopamine. | Acetylcholine worsens psychosis ~ No; dopamine.

## Gabapentinoids | gabapentin, pregabalin
use: Neuropathic pain {neuropathy}; Focal epilepsy {aed}; GAD (pregabalin) {anxiety}
how: Bind α2δ subunit of Ca²⁺ channels → ↓ excitatory neurotransmitter release
howx: Bind GABA-A receptors → ↑ inhibitory signalling ~ Despite the name, they don't act on GABA receptors; they bind α2δ. | Bind α2δ subunit of Na⁺ channels → ↑ excitatory neurotransmitter release ~ α2δ belongs to Ca²⁺ channels, and release falls. | Block substance P (NK1) receptors → ↓ pain signalling ~ They bind the α2δ subunit of Ca²⁺ channels.
se: Dizziness; Drowsiness; Weight gain; Dependence and misuse (Class C); Respiratory depression with opioids
sewhy: They reduce neuronal calcium entry, depressing the CNS (dizziness, drowsiness) and adding to opioid respiratory depression; weight gain is common (appetite and fluid retention), and they're misused, so they're controlled drugs.
cau: Renal impairment {crcl} :: Renally cleared: reduce dose || Hepatically cleared: no change ~ Renally cleared; reduce the dose. | Nephrotoxic: avoid ~ Not nephrotoxic; reduce the dose. | Renally cleared: increase dose ~ Reduce it.
cau: With opioids {hypovent} :: Combined respiratory depression || Combined hypertension ~ No; respiratory depression. | Combined liver toxicity ~ No; respiratory depression. | Opioids block gabapentin absorption ~ No; combined respiratory depression.
cau: History of substance misuse {alcohol} :: Misuse potential || Liver toxicity with alcohol ~ The concern is misuse (they're controlled drugs). | Seizures on the first dose ~ No; misuse potential. | Interacts with methadone metabolism ~ Not the key reason; misuse potential.

## Topiramate
use: Migraine prophylaxis {migraine}; Epilepsy {aed}
how: Na⁺ channel block, ↑ GABA, AMPA antagonism, carbonic anhydrase inhibition
howx: Na⁺ channel opening, ↓ GABA, AMPA agonism, carbonic anhydrase activation ~ Every effect is reversed. | SV2A binding, D2 blockade, NMDA agonism ~ Topiramate: Na⁺ block, ↑ GABA, AMPA antagonism, carbonic anhydrase inhibition. | GABA reuptake inhibition only ~ It has several actions: Na⁺ block, ↑ GABA, AMPA antagonism, carbonic anhydrase inhibition.
se: Paraesthesia; Weight loss; Cognitive slowing; Kidney stones; Acute angle-closure glaucoma; Teratogenic
sewhy: Topiramate inhibits carbonic anhydrase like acetazolamide (paraesthesia, kidney stones), slows cognition and suppresses appetite; it can cause acute angle closure by swelling the ciliary body. It's teratogenic (MHRA Pregnancy Prevention Programme) and, at higher doses, reduces the effect of the combined pill.
ci: Pregnancy, or could become pregnant without effective contraception {pregnancy} :: Teratogenic (cleft lip/palate, low birthweight) || Teratogenic (limb shortening, deafness) ~ Topiramate is linked to cleft lip/palate and low birthweight. | Not teratogenic (only preterm birth) ~ It is teratogenic. | Teratogenic (cataracts, microphthalmia) ~ No; cleft lip/palate and low birthweight.
cau: Kidney stones {stones} :: Carbonic anhydrase inhibition → stones || Carbonic anhydrase activation → stones ~ It inhibits carbonic anhydrase. | Hypercalcaemia → stones ~ No; carbonic anhydrase inhibition (alkaline urine, low citrate). | Uric acid excess → stones ~ No; carbonic anhydrase inhibition.
cau: Combined pill {interactions} :: Reduces contraceptive effect at higher doses || Increases contraceptive effect at higher doses ~ It reduces it (enzyme induction). | Causes VTE with the pill ~ No; reduced contraceptive effect. | Reduces contraceptive effect at any dose ~ Mainly at higher doses (over 200 mg a day).

# msk | Gout, arthritis & immunosuppressants

## Allopurinol
use: Gout prevention (treat to urate <0.36) {gout-rx}; Tumour lysis prevention
how: Inhibits xanthine oxidase → ↓ urate production
howx: Increases renal urate excretion ~ That's probenecid (uricosuric); allopurinol blocks urate production. | Inhibits xanthine oxidase → ↑ urate production ~ Blocking the enzyme lowers urate. | Breaks down urate to allantoin ~ That's rasburicase; allopurinol inhibits xanthine oxidase.
se: Rash (stop: risk of SJS/DRESS); Flare when starting; GI upset
sewhy: GI upset is common. Rapid falls in urate mobilise crystals (flares when starting), and rarely it triggers severe HLA-B*58:01-linked skin reactions (SJS/DRESS), so stop it if a rash appears.
ci: Starting during an acute flare without cover {gout-rx} :: Shifting urate prolongs the flare; continue if already taking || Raises urate further, prolonging the flare; stop if already taking ~ Shifting urate levels prolong a flare; don't stop it if already on it. | Interacts with colchicine; continue if already taking ~ No interaction issue; shifting urate prolongs the flare. | Causes kidney stones during a flare; stop if already taking ~ The issue is prolonging the flare; continue if already taking.
ci: With azathioprine or mercaptopurine {ibd-rx} :: Blocks their breakdown → marrow failure || Speeds their breakdown → loss of effect ~ It blocks their breakdown. | Additive liver failure ~ The danger is marrow failure. | Blocks their absorption → flare ~ No; levels rise → marrow failure.
ci: HLA-B 58:01 positive (Han Chinese, Thai, Korean) {skin-reaction} :: High risk of severe skin reactions || High risk of liver failure ~ HLA-B*58:01 predicts severe skin reactions (SJS/TEN, DRESS). | High risk of gout flares ~ No; severe skin reactions. | Low risk of reactions ~ High risk of severe skin reactions.
cau: Renal impairment {ckd} :: Start low || Start high ~ Start low and titrate. | Avoid completely ~ It can be used; start low. | No change ~ Start low.

## Colchicine
use: Acute gout {gout-rx}; Pericarditis; Flare prophylaxis when starting allopurinol {gout-rx}
how: Inhibits microtubule assembly → ↓ neutrophil migration and inflammasome activation
howx: Stabilises microtubules → ↑ neutrophil migration ~ It inhibits microtubule assembly, cutting neutrophil migration. | Dissolves urate crystals in the joint ~ It doesn't dissolve crystals; it blocks neutrophil migration. | Inhibits microtubule assembly → ↓ urate crystal formation ~ It doesn't stop crystals forming; it dampens the neutrophil response.
se: Diarrhoea, nausea, vomiting; Myopathy; Neuropathy; Bone marrow suppression
sewhy: Colchicine stops microtubules forming in all dividing cells, so the fast-turnover gut lining suffers first (diarrhoea); toxicity affects muscle, nerves and marrow.
ci: Severe renal impairment {crcl} :: Accumulates → toxicity || Cleared faster, so no effect ~ It accumulates. | Nephrotoxic → AKI ~ Not nephrotoxic; it accumulates. | Causes hyperkalaemia ~ No; accumulation and toxicity.
ci: With clarithromycin or other strong CYP3A4/P-gp inhibitors {interactions} :: Fatal colchicine toxicity || Clarithromycin failure ~ Colchicine levels rise to fatal levels. | Additive liver toxicity ~ No; fatal colchicine toxicity. | Reduced colchicine effect ~ Levels rise; toxicity.
cau: Blood dyscrasias {anaemia-type} :: Marrow suppression || Red cell sickling ~ Colchicine can suppress the marrow. | Platelet activation ~ No; marrow suppression. | Polycythaemia ~ No; marrow suppression.

## Methotrexate
use: Rheumatoid arthritis (weekly) {ra}; Psoriasis; Crohn's {ibd-rx}; Ectopic pregnancy (IM) {ectopic}
how: Inhibits dihydrofolate reductase → ↓ DNA synthesis
howx: Activates dihydrofolate reductase → ↑ DNA synthesis ~ It inhibits DHFR. | Inhibits thymidine kinase → ↓ RNA synthesis ~ It inhibits DHFR, cutting DNA synthesis. | Inhibits dihydrofolate reductase → ↑ folate stores ~ It depletes active folate, cutting DNA synthesis.
se: Mouth ulcers; Bone marrow suppression; Hepatotoxicity, fibrosis; Pneumonitis; Nausea; Infections; Teratogenic
sewhy: As a folate antagonist it stops rapidly dividing cells (mouth ulcers, marrow suppression, infections, teratogenicity) and causes nausea, often the day after the weekly dose; over time it damages liver and lung (fibrosis, pneumonitis). Weekly folic acid reduces toxicity.
ci: Pregnancy (and for 6 months after stopping, both partners) {pregnancy} :: Antifolate → miscarriage and malformations || Antifolate → maternal anaemia only ~ It causes miscarriage and malformations. | Oestrogen block → infertility only ~ It's a teratogenic antifolate. | Immunosuppression → fetal infection ~ The issue is antifolate teratogenicity and miscarriage.
ci: Significant renal impairment {crcl} :: Renally excreted → toxicity || Hepatically cleared → toxicity ~ It's renally excreted. | Renally excreted → loss of effect ~ It accumulates. | Nephrotoxic only at high doses ~ The point is accumulation and toxicity.
ci: Liver disease or alcohol excess {liver} :: Hepatotoxic || Nephrotoxic ~ Hepatotoxic. | Ototoxic ~ Hepatotoxic. | Causes hypoglycaemia ~ Hepatotoxic.
ci: With trimethoprim or co-trimoxazole {interactions} :: Additive antifolate effect → pancytopenia || Trimethoprim inactivates methotrexate ~ No; additive antifolate effect. | Additive hyperkalaemia ~ No; pancytopenia. | Additive antifolate effect → kidney stones ~ The danger is pancytopenia.
cau: Active infection {sepsis} :: Immunosuppressive || Antibacterial ~ No; it suppresses immunity. | Pro-inflammatory ~ No; immunosuppressive. | Raises fever ~ No; immunosuppressive.

## Hydroxychloroquine and sulfasalazine
use: Rheumatoid arthritis (conventional DMARDs) {ra}
how: Hydroxychloroquine: lysosomal immunomodulation; sulfasalazine: 5-ASA + sulfapyridine
howx: Hydroxychloroquine: TNF-α blockade; sulfasalazine: methotrexate prodrug ~ HCQ modulates lysosomes; sulfasalazine splits into 5-ASA and sulfapyridine. | Hydroxychloroquine: folate antagonism; sulfasalazine: COX-2 inhibition ~ HCQ: lysosomal; SSZ: 5-ASA + sulfapyridine. | Hydroxychloroquine: 5-ASA + sulfapyridine; sulfasalazine: lysosomal immunomodulation ~ Swapped.
se: Hydroxychloroquine: retinopathy (screen after 5 years); Sulfasalazine: orange urine, oligospermia, marrow suppression, rash
sewhy: Hydroxychloroquine accumulates in the retina with long use (screen after 5 years); sulfasalazine's sulfapyridine part colours urine orange, lowers sperm count and can suppress the marrow.
ci: Existing maculopathy (hydroxychloroquine) {eye} :: Accelerates retinal toxicity || Causes cataracts ~ The risk is retinal toxicity. | Raises intraocular pressure ~ No; retinal toxicity. | Causes corneal ulcers ~ No; retinal toxicity.
ci: Sulfonamide or salicylate allergy (sulfasalazine) {hypersens} :: Contains both || Contains neither ~ It contains both a sulfonamide and a salicylate. | Contains penicillin ~ No; both a sulfonamide and a salicylate. | Contains only a salicylate ~ It contains both.
cau: G6PD deficiency (sulfasalazine) {g6pd} :: Haemolysis || Hepatitis ~ The risk is haemolysis. | Neutropenia only ~ Haemolysis. | Thrombosis ~ Haemolysis.

# women | Women's health, pregnancy & urology

## Combined hormonal contraception | COCP, patch, ring
use: Contraception {termination}; Heavy menstrual bleeding {hmb}; PCOS, acne {subfert}
how: Oestrogen + progestogen suppress ovulation (no LH surge)
howx: Oestrogen + progestogen block implantation only (ovulation continues) ~ They mainly stop ovulation by suppressing the LH surge. | Oestrogen + progestogen trigger an early LH surge (premature ovulation) ~ They suppress the LH surge, so there's no ovulation. | Oestrogen + testosterone suppress ovulation (no FSH) ~ It's oestrogen plus a progestogen.
se: Nausea; Breast tenderness; Breakthrough bleeding; Headache; Mood change; Raised BP; VTE; Arterial thrombosis (MI, stroke) with risk factors
sewhy: Oestrogen raises clotting factors (VTE, and arterial clots in smokers over 35 or with migraine with aura) and angiotensinogen (BP), and causes nausea, breast tenderness and headache; changing hormone levels cause breakthrough bleeding and mood change.
ci: Migraine with aura {migraine} :: ↑ ischaemic stroke || ↑ haemorrhagic stroke ~ The risk is ischaemic stroke. | ↑ migraine frequency only ~ The danger is ischaemic stroke. | ↑ retinal detachment ~ No; ischaemic stroke.
ci: Previous VTE or known thrombophilia {vte} :: Oestrogen raises clotting factors || Oestrogen lowers clotting factors ~ It raises them. | Progestogen raises the platelet count ~ The issue is oestrogen raising clotting factors. | Oestrogen damages vein valves ~ No; it raises clotting factors.
ci: Smokers aged ≥35 (≥15/day) {smoking} :: Arterial thrombosis (MI, stroke) || Venous thrombosis only (DVT) ~ In older smokers the concern is arterial (MI, stroke). | Lung cancer ~ No; arterial thrombosis. | Reduced contraceptive effect ~ No; arterial thrombosis.
ci: BP ≥160/100 or vascular disease {htn} :: Arterial thrombosis || Hypokalaemia ~ No; arterial thrombosis. | Reduced pill efficacy ~ No; arterial thrombosis. | Renal artery stenosis ~ No; arterial thrombosis.
ci: Current breast cancer {breastca} :: Hormone-sensitive tumour || Interacts with chemotherapy ~ The reason is hormone sensitivity. | Masks lumps on examination ~ No; the tumour is hormone-sensitive. | Causes lymphoedema ~ No; the tumour is hormone-sensitive.
ci: Under 3 weeks postpartum {pregnancy} :: Postpartum hypercoagulability || Postpartum anaemia ~ No; postpartum hypercoagulability. | Delayed uterine involution ~ No; hypercoagulability. | Worse postnatal depression ~ No; hypercoagulability.
ci: Major surgery with prolonged immobility {vte} :: Stop 4 weeks before || Stop 1 day before ~ Stop 4 weeks before (VTE risk). | Continue throughout ~ Stop 4 weeks before. | Stop 6 months before ~ Four weeks is enough.
ci: Severe liver disease {liver} :: Oestrogen is liver-metabolised and worsens liver tumours || Oestrogen is renally excreted and damages the kidneys ~ It's metabolised in the liver and can worsen liver tumours. | Progestogen reactivates hepatitis B ~ No; oestrogen is liver-metabolised and worsens liver tumours. | Oestrogen lowers albumin and causes ascites ~ No; liver metabolism and tumour growth are the issues.

## Progestogen-only methods | POP, implant, injection, LNG-IUS
use: Contraception, including when oestrogen is contraindicated {termination}; Heavy menstrual bleeding (LNG-IUS) {hmb}; Endometrial protection in HRT {hrt}
how: Thicken cervical mucus, thin endometrium (± inhibit ovulation)
howx: Thin cervical mucus, thicken endometrium (± trigger ovulation) ~ They thicken mucus and thin the endometrium. | Kill sperm in the uterus (spermicidal) ~ No; they change the mucus and endometrium. | Release copper ions that are toxic to sperm ~ That's the copper IUD; progestogens thicken mucus.
se: Irregular bleeding; Mood change; Acne; Injection: bone loss, weight gain, delayed return of fertility
sewhy: Progestogen alone makes the endometrium unstable (irregular bleeding), has androgenic effects (acne) and can affect mood; the injection suppresses oestrogen (bone loss) and its effect wears off slowly (delayed fertility).
ci: Current breast cancer {breastca} :: Hormone-sensitive tumour || Progestogen interacts with tamoxifen ~ The reason is hormone sensitivity. | Causes breast cysts ~ No; hormone-sensitive tumour. | Increases bleeding during surgery ~ No; hormone-sensitive tumour.
ci: Current PID or STI (LNG-IUS) {pid} :: Insertion spreads infection upwards || Progestogen weakens immunity ~ No; insertion carries infection upwards. | The device can't be inserted through pus ~ No; insertion spreads infection. | Antibiotics stop the device working ~ No; insertion spreads infection upwards.
ci: Distorted uterine cavity, e.g. large fibroids (LNG-IUS) {hmb} :: Can't sit correctly → expulsion || Fibroids absorb the progestogen ~ No; the device can't sit correctly. | Progestogen makes fibroids grow ~ No; a distorted cavity → expulsion. | Insertion makes fibroids degenerate ~ No; it can't sit correctly.
ci: Unexplained vaginal bleeding (LNG-IUS) {gynca} :: Could mask endometrial or cervical cancer || Could cause endometrial cancer ~ It protects the endometrium; the issue is masking cancer. | Bleeding expels the device ~ No; it could mask cancer. | Bleeding means pregnancy ~ Investigate first, as it could mask cancer.

## HRT | oestrogen ± progestogen
use: Menopausal symptoms {hrt}; Premature ovarian insufficiency until ~51 {menopause}; Osteoporosis prevention (younger women) {osteoporosis}
how: Replaces oestrogen; progestogen protects the endometrium if the uterus is present
howx: Replaces progesterone; oestrogen protects the endometrium if the uterus is present ~ It replaces oestrogen; the progestogen protects the endometrium. | Replaces oestrogen; progestogen protects the breast from cancer ~ Progestogen protects the endometrium (combined HRT slightly raises breast risk). | Replaces testosterone; oestrogen protects bones only ~ It replaces oestrogen, with progestogen for women with a uterus.
se: Breast tenderness; Bleeding; Nausea; Headache; Small ↑ breast cancer (combined), VTE and stroke (oral)
sewhy: Oestrogen and progestogen cause breast tenderness, bleeding, nausea and headache, which often settle in 3 months; oral oestrogen raises clotting factors (VTE, stroke), and combined HRT slightly increases breast cancer risk with duration.
ci: Current or past breast cancer {breastca} :: Oestrogen drives hormone-sensitive tumours || Oestrogen causes lymphoedema ~ No; it drives hormone-sensitive tumours. | Progestogen interacts with chemotherapy ~ No; oestrogen drives the tumour. | Oestrogen raises clotting in the breast ~ No; it drives hormone-sensitive tumours.
ci: Undiagnosed vaginal bleeding {gynca} :: May be endometrial cancer: investigate first || May be pregnancy: do a test and continue ~ Postmenopausal bleeding may be endometrial cancer; investigate first. | May be fibroids: start HRT to shrink them ~ Investigate first: it may be cancer. | May be atrophy: start HRT straight away ~ Investigate before starting.
ci: Active or recent VTE (oral HRT) {vte} :: Oral oestrogen raises clotting factors; transdermal doesn't || Transdermal oestrogen raises clotting factors; oral doesn't ~ It's the other way round: oral oestrogen passes through the liver. | Progestogen dissolves clots, so stop it ~ No; oral oestrogen raises clotting factors. | All HRT raises clotting factors equally ~ Transdermal doesn't raise them.
ci: Active arterial disease (recent MI or stroke) {acs} :: ↑ arterial events || ↓ arterial events ~ HRT doesn't protect; it can raise arterial events. | ↑ heart block ~ No; ↑ arterial events. | ↑ cholesterol ~ No; ↑ arterial events.
ci: Active liver disease {liver} :: Impaired metabolism || Increased metabolism ~ Metabolism is impaired. | Causes gallstones in everyone ~ No; impaired metabolism. | Reactivates hepatitis B ~ No; impaired metabolism.
ci: Oestrogen alone with a uterus {hrt} :: Unopposed oestrogen → endometrial hyperplasia and cancer || Unopposed oestrogen → ovarian cysts ~ The risk is endometrial hyperplasia and cancer. | Unopposed progestogen → endometrial atrophy ~ It's unopposed oestrogen that causes hyperplasia. | Unopposed oestrogen → cervical cancer ~ It's the endometrium at risk.

## Ovulation induction | letrozole, clomifene
use: Anovulatory infertility, PCOS {subfert}
how: Letrozole: aromatase inhibitor; clomifene: anti-oestrogen at hypothalamus → ↑ FSH
howx: Letrozole: anti-oestrogen at hypothalamus; clomifene: aromatase inhibitor → ↑ FSH ~ Swapped: letrozole inhibits aromatase; clomifene is the anti-oestrogen. | Letrozole: FSH analogue; clomifene: LH analogue → direct ovarian stimulation ~ Both act indirectly, raising the body's own FSH. | Letrozole: progesterone antagonist; clomifene: GnRH antagonist → ↓ FSH ~ They raise FSH: letrozole by cutting oestrogen, clomifene by blocking its feedback.
se: Hot flushes; Multiple pregnancy; Ovarian hyperstimulation; Visual disturbance (clomifene)
sewhy: Letrozole lowers oestrogen and clomifene blocks oestrogen receptors, so both cause hot flushes; clomifene can also disturb vision (stop it if so). Stimulating several follicles causes multiple pregnancy and ovarian hyperstimulation.
ci: Pregnancy {pregnancy} :: No benefit and possible fetal harm || Causes twins in every pregnancy ~ Multiple pregnancy is a treatment risk, but once pregnant there's no benefit and possible harm. | Proven to prevent miscarriage ~ No benefit; possible harm. | Causes maternal hypertension ~ No; no benefit and possible fetal harm.
ci: Liver disease {liver} :: Impaired metabolism || Increased metabolism ~ Impaired. | Direct nephrotoxicity ~ No; impaired metabolism. | Causes gallstones ~ No; impaired metabolism.
cau: Ovarian cysts (clomifene) {subfert} :: Cyst enlargement || Prevents cyst rupture ~ It can enlarge cysts. | Ovarian cancer ~ The concern is cyst enlargement. | Cyst shrinkage ~ It can enlarge them.

## Mifepristone + misoprostol
use: Medical termination of pregnancy {termination}; Management of missed miscarriage {ectopic}
how: Mifepristone: progesterone receptor antagonist; misoprostol: prostaglandin → contractions
howx: Mifepristone: oestrogen receptor antagonist; misoprostol: oxytocin analogue → contractions ~ Mifepristone blocks progesterone; misoprostol is a prostaglandin. | Mifepristone: progesterone receptor agonist; misoprostol: prostaglandin antagonist → relaxation ~ Mifepristone blocks progesterone; misoprostol causes contractions. | Mifepristone: prostaglandin → contractions; misoprostol: progesterone receptor antagonist ~ Swapped.
se: Cramping; Bleeding; Nausea; Diarrhoea
sewhy: Mifepristone blocks progesterone and misoprostol makes the uterus contract, which causes the expected cramping and bleeding; misoprostol also stimulates the gut.
ci: Suspected ectopic pregnancy {ectopic} :: Won't treat it and delays diagnosis → rupture || Treats it but causes heavy bleeding ~ It won't treat an ectopic; the delay risks rupture. | Moves the ectopic into the uterus ~ Impossible; it delays diagnosis → rupture. | Triggers maternal hypertension ~ No; it won't treat it and delays diagnosis.
ci: Chronic adrenal failure (mifepristone) {adrenal} :: Also blocks glucocorticoid receptors || Also blocks mineralocorticoid receptors only ~ It blocks glucocorticoid receptors, worsening adrenal failure. | Stimulates ACTH release ~ No; it blocks glucocorticoid receptors. | Raises cortisol to toxic levels ~ No; it blocks cortisol's receptor.
ci: Severe asthma needing oral steroids (mifepristone) {asthma} :: Blocks steroid effects || Causes bronchospasm through prostaglandins ~ Mifepristone blocks glucocorticoid receptors, undoing steroid control. | Raises steroid levels to toxicity ~ It blocks steroid effects. | Interacts with salbutamol ~ No; it blocks steroid effects.
ci: Bleeding disorders or anticoagulation {bleeding} :: Heavy bleeding || Thrombosis ~ The risk is heavy bleeding. | Failed abortion ~ Not the reason; heavy bleeding. | Infection ~ No; heavy bleeding.

## Oxytocin
use: Induction and augmentation of labour {labour}; Third stage and postpartum haemorrhage {labour}
how: Stimulates uterine oxytocin receptors → contractions
howx: Blocks uterine oxytocin receptors → relaxation ~ It stimulates them, causing contractions. | Stimulates uterine prostaglandin receptors → cervical softening only ~ It acts on oxytocin receptors to cause contractions. | Stimulates uterine β2 receptors → contractions ~ β2 stimulation relaxes the uterus; oxytocin acts on its own receptors.
se: Uterine hyperstimulation → fetal distress; Water intoxication, hyponatraemia; Hypotension (bolus)
sewhy: Oxytocin makes the uterus contract, and too much reduces placental blood flow (fetal distress). It resembles ADH, so large doses with fluids cause water retention and hyponatraemia, and a rapid IV bolus relaxes vascular smooth muscle (hypotension).
ci: Obstructed labour or cephalopelvic disproportion {labour} :: Forced contractions → uterine rupture || Weak contractions → prolonged labour ~ Contractions against an obstruction risk rupture. | Fetal macrosomia ~ No; uterine rupture. | Postpartum haemorrhage only ~ The danger is uterine rupture.
ci: Fetal distress {labour} :: Further compromises placental blood flow || Improves placental blood flow ~ Contractions reduce placental flow. | Causes fetal tachycardia only ~ No; it further compromises placental flow. | Triggers fetal seizures ~ No; it further reduces placental flow.
ci: Placenta praevia {aph} :: Contractions over the os → massive haemorrhage || Contractions push the placenta up → safe delivery ~ Contractions over a low placenta cause massive bleeding. | Contractions → amniotic fluid embolism ~ No; massive haemorrhage. | Oxytocin thins the placenta ~ No; contractions over the os cause haemorrhage.

## Labetalol
use: Hypertension in pregnancy and pre-eclampsia (first line) {preeclampsia}
how: α1 + non-selective β blocker
howx: α1 agonist + β1-selective blocker ~ It blocks α1 and both β receptors. | α2 agonist + non-selective β blocker ~ The α2 part is methyldopa-like; labetalol blocks α1. | Calcium channel blocker + β2 agonist ~ It's an α1 and non-selective β blocker.
se: Postural hypotension; Bradycardia; Bronchospasm (asthma); Fatigue; Scalp tingling; Hepatotoxicity (rare)
sewhy: Labetalol is a non-selective β-blocker with added α1 block, so it shares the β-blocker effects (bradycardia, fatigue, bronchospasm in asthma, which is why nifedipine is used in asthmatic women), and the α1 block adds postural hypotension. Scalp tingling is characteristic, and it rarely injures the liver.
ci: Asthma {asthma} :: Non-selective β-blockade → bronchospasm; use nifedipine || β1-selective blockade → bronchospasm; use bisoprolol ~ It's non-selective, and nifedipine is the alternative. | α1 blockade → bronchospasm; use doxazosin ~ The problem is β2 blockade. | Non-selective β-blockade → bronchospasm; cover it with salbutamol ~ Avoid labetalol and use nifedipine.
ci: Heart block {heartblock} :: Slows conduction || Speeds conduction ~ It slows conduction. | Causes coronary spasm ~ No; it slows conduction. | Raises potassium ~ No; it slows conduction.

## Tamsulosin | alpha-1 blockers
use: BPH / LUTS {retention}; Ureteric stones 5–10 mm (expulsive therapy) {stones}
how: Blocks α1A receptors → relaxes prostate and bladder-neck smooth muscle
howx: Stimulates α1A receptors → contracts the bladder neck ~ It blocks α1A, relaxing the prostate and bladder neck. | Blocks β3 receptors → contracts the detrusor ~ It acts on α1A receptors in the prostate. | Blocks α1B receptors → relaxes arterioles mainly ~ It's selective for α1A (prostate), so it has less effect on BP.
se: Postural hypotension, dizziness; Retrograde ejaculation; Floppy iris syndrome; Nasal congestion; Headache
sewhy: Tamsulosin is selective for α1A receptors in the prostate and bladder neck, so it lowers BP less than doxazosin, but it relaxes the bladder neck during ejaculation (retrograde ejaculation) and the iris dilator (floppy iris during cataract surgery, which can persist after stopping). Vasodilation causes nasal congestion and headache.
ci: Postural hypotension or micturition syncope {syncope} :: Worsens BP on standing || Causes urinary retention on standing ~ It relieves retention; BP drops on standing. | Slows the heart ~ No; it worsens postural BP. | Raises BP on standing ~ It lowers it.
cau: Planned cataract surgery {eye} :: Floppy iris syndrome: tell the surgeon || Raised intraocular pressure: stop a week before ~ The issue is floppy iris syndrome during surgery: tell the surgeon. | Retinal detachment: avoid surgery ~ No; floppy iris syndrome. | Corneal oedema: double the dose ~ No; floppy iris syndrome.

## 5α-reductase inhibitors | finasteride, dutasteride
use: BPH with large prostate {retention}
how: Block testosterone → DHT conversion → prostate shrinks over ~6 months
howx: Block testosterone receptors → prostate shrinks within days ~ They block conversion to DHT, and it takes about 6 months. | Block DHT → testosterone conversion → prostate grows ~ They block testosterone becoming DHT, shrinking the prostate. | Block oestrogen synthesis → prostate shrinks over ~6 months ~ They block testosterone → DHT conversion.
se: ↓ libido; Erectile dysfunction; Gynaecomastia; Halves PSA
sewhy: Reduced DHT lowers libido and erectile function and can cause gynaecomastia; it halves PSA, so readings must be doubled.
ci: Women who are or may become pregnant (handling crushed tablets) {pregnancy} :: Blocks DHT → feminises a male fetus || Blocks oestrogen → masculinises a female fetus ~ Blocking DHT under-virilises a male fetus. | Causes miscarriage ~ No; it feminises a male fetus's genitals. | Blocks DHT → hair loss in the mother ~ The danger is to a male fetus.
cau: PSA monitoring {prostate} :: Double the PSA value when interpreting || Halve the PSA value when interpreting ~ They halve PSA, so double the reading. | PSA becomes unreliable: stop testing ~ Just double the value. | PSA rises: expect false positives ~ PSA falls by about half.

## Bladder antimuscarinics | oxybutynin, solifenacin
use: Overactive bladder, urge incontinence {incontinence}
how: Block M3 receptors on the detrusor
howx: Stimulate M3 receptors on the detrusor ~ They block M3, relaxing the detrusor. | Block nicotinic receptors on the urethral sphincter ~ They block muscarinic M3 receptors on the detrusor. | Block M2 receptors in the bladder lining only ~ The key target is M3 on the detrusor.
se: Dry mouth; Constipation; Blurred vision; Urinary retention; Tachycardia; Confusion and cognitive decline (elderly)
sewhy: Blocking muscarinic receptors beyond the bladder causes the usual antimuscarinic effects (dry mouth, constipation, blurred vision, tachycardia), and too much detrusor relaxation can cause retention. Oxybutynin crosses into the brain, adding to anticholinergic burden (confusion, cognitive decline), so mirabegron is preferred in frail older people.
ci: Angle-closure glaucoma {glaucoma} :: Mydriasis blocks drainage || Miosis blocks drainage ~ Antimuscarinics dilate the pupil. | Raises aqueous production ~ No; mydriasis. | Dries the eye ~ No; mydriasis blocks drainage.
ci: Urinary retention or outflow obstruction {retention} :: Weakens the detrusor further || Strengthens the detrusor ~ They weaken it. | Constricts the urethra ~ No; it weakens the detrusor. | Increases urine production ~ No; it weakens the detrusor.
ci: Myasthenia gravis {myasthenia} :: Worsens weakness || Improves weakness ~ They worsen it. | Causes a cholinergic crisis ~ They're anticholinergic; they worsen weakness. | Causes thymus growth ~ No; worsens weakness.
ci: Severe ulcerative colitis or toxic megacolon {toxicmega} :: Reduces gut motility || Increases gut motility ~ They reduce it. | Increases gut secretions ~ No; they reduce motility. | Causes bowel ischaemia ~ No; they reduce motility.
cau: Frail elderly, dementia {dementia} :: Anticholinergic burden → confusion; prefer mirabegron || Cholinergic excess → falls; prefer oxybutynin ~ They're anticholinergic, and oxybutynin is the worst for confusion. | Anticholinergic burden → confusion; prefer oxybutynin ~ Oxybutynin is the most likely to confuse; mirabegron avoids it. | Hypertension → stroke; prefer tamsulosin ~ No; anticholinergic confusion, so prefer mirabegron.

## Mirabegron
use: Overactive bladder {incontinence}
how: β3 agonist → detrusor relaxation
howx: β3 antagonist → detrusor contraction ~ It's an agonist, relaxing the detrusor. | β2 agonist → detrusor relaxation ~ It's selective for β3. | β3 agonist → urethral sphincter contraction ~ It relaxes the detrusor.
se: Raised BP; Tachycardia; UTI
sewhy: As a β3 agonist it relaxes the bladder but can raise BP and heart rate, so check BP; UTIs are more common.
ci: Severe uncontrolled hypertension {htn} :: Raises BP further || Lowers BP too far ~ It can raise BP. | Causes heart block ~ No; it raises BP. | Causes fluid overload ~ No; it raises BP.

## PDE5 inhibitors | sildenafil, tadalafil
use: Erectile dysfunction {male}; Pulmonary arterial hypertension {pah}; BPH (tadalafil) {retention}
how: Inhibit PDE5 → ↑ cGMP → smooth-muscle relaxation and vasodilation
howx: Inhibit PDE3 → ↑ cAMP → increased contractility ~ They inhibit PDE5, raising cGMP. | Activate PDE5 → ↓ cGMP → smooth-muscle contraction ~ Inhibit, not activate. | Block α1 receptors → penile vasodilation ~ They inhibit PDE5, raising cGMP.
se: Headache; Flushing; Nasal congestion; Dyspepsia; Blue-tinged vision; Priapism; Sudden vision loss (NAION, rare)
sewhy: Raising cGMP dilates vessels elsewhere (headache, flushing, nasal congestion) and relaxes the lower oesophageal sphincter (dyspepsia). Sildenafil also inhibits retinal PDE6 (blue-tinged vision); prolonged erections and, rarely, optic nerve ischaemia (NAION) occur.
ci: Taking nitrates (GTN, ISMN) or nicorandil {acs-rx} :: Both raise cGMP → profound hypotension || Both lower cGMP → priapism ~ Both raise cGMP; together BP falls profoundly. | Nitrates block sildenafil metabolism → visual loss ~ No; additive cGMP → hypotension. | Both cause tachyarrhythmias ~ No; profound hypotension.
ci: Recent MI or stroke, unstable angina, hypotension {acs} :: Can't tolerate the vasodilation || Can't tolerate the bradycardia ~ The issue is vasodilation (and the BP drop). | Raises clot risk ~ No; vasodilation. | Raises BP dangerously ~ It lowers BP.
ci: Previous NAION (sudden optic nerve ischaemia) {eye} :: Can recur || Can cause retinal detachment ~ NAION can recur. | Can cause cataracts ~ No; NAION can recur. | Can cause glaucoma ~ No; it can recur.

## GnRH agonists for prostate cancer | goserelin, leuprorelin
use: Prostate cancer (androgen deprivation) {prostate}; Precocious puberty; Fibroids before surgery {hmb}
how: Continuous GnRH stimulation down-regulates the pituitary → ↓ testosterone
howx: Pulsatile GnRH stimulation boosts the pituitary → ↑ testosterone ~ Continuous stimulation down-regulates GnRH receptors, cutting testosterone. | Block androgen receptors in the prostate → ↓ testosterone action ~ That's anti-androgens (e.g. bicalutamide); GnRH agonists switch off the pituitary. | Inhibit adrenal androgen synthesis (CYP17) → ↓ testosterone ~ That's abiraterone; GnRH agonists down-regulate the pituitary.
se: Hot flushes; ↓ libido; Osteoporosis; Metabolic syndrome; Tumour flare (first weeks)
sewhy: Lowering testosterone causes hot flushes, low libido, bone loss and metabolic syndrome; an initial testosterone surge can flare the tumour.
ci: Starting in prostate cancer without anti-androgen cover {prostate} :: Initial LH surge → tumour flare: bone pain, spinal cord compression || Initial LH drop → hot flushes only ~ There's an initial LH surge, which can flare the tumour. | Immediate castration → osteoporotic fractures ~ Bone loss is long-term; the start-up danger is tumour flare. | Initial FSH surge → testicular swelling ~ The danger is an LH (testosterone) surge flaring the tumour.

# eye | Eye

## Prostaglandin analogue eye drops | latanoprost
use: Open-angle glaucoma, first-line drops (laser is offered first) {eye-rx}
how: ↑ uveoscleral outflow of aqueous
howx: ↑ aqueous production by the ciliary body ~ They increase outflow (uveoscleral), not production. | ↓ uveoscleral outflow of aqueous ~ They increase it. | Shrinks the lens to widen the drainage angle ~ No; ↑ uveoscleral outflow.
se: Iris darkening; Eyelash growth; Red eye; Periorbital fat loss
sewhy: Prostaglandins stimulate melanocytes (iris darkening) and hair follicles (longer lashes), and cause conjunctival redness and loss of fat around the eye.
cau: Active uveitis or macular oedema {redeye} :: Can worsen inflammation || Can raise intraocular pressure ~ They lower IOP; the concern is worsening inflammation. | Can cause cataracts ~ No; worsening inflammation. | Can dilate the pupil ~ No; worsening inflammation.

## Timolol eye drops | topical beta-blocker
use: Glaucoma {eye-rx}
how: ↓ aqueous production by the ciliary body
howx: ↑ aqueous outflow through the trabecular meshwork ~ Timolol reduces aqueous production. | ↑ aqueous production by the ciliary body ~ It reduces production. | ↓ aqueous production by the lens ~ The ciliary body makes aqueous.
se: Stinging; Systemic β-blockade: bronchospasm, bradycardia
sewhy: The drops sting briefly. They drain into the nose and are absorbed without first-pass metabolism, so they can cause the same systemic effects as β-blocker tablets, mainly bronchospasm and bradycardia.
ci: Asthma {asthma} :: Absorbed through the nasolacrimal duct → bronchospasm || Absorbed through the cornea → raised IOP ~ Systemic absorption through the nasal mucosa causes bronchospasm. | Drops irritate the throat → cough only ~ No; systemic β-blockade → bronchospasm. | Absorbed through the nasolacrimal duct → tachycardia ~ β-blockade slows the heart; the asthma risk is bronchospasm.
ci: Bradycardia or heart block {heartblock} :: Systemic β-blockade || Local α-blockade ~ Absorbed timolol blocks β receptors throughout the body. | Systemic β-stimulation ~ It blocks β receptors. | Vagal stimulation from eye drops ~ No; systemic β-blockade.

## Acetazolamide
use: Acute angle-closure glaucoma {eye-rx}; Idiopathic intracranial hypertension; Altitude sickness
how: Carbonic anhydrase inhibitor → ↓ aqueous (and CSF) production
howx: Carbonic anhydrase activator → ↑ aqueous outflow ~ It inhibits carbonic anhydrase, cutting aqueous production. | Osmotic diuretic → draws water out of the eye ~ That's mannitol; acetazolamide inhibits carbonic anhydrase. | Loop diuretic → ↓ aqueous production ~ It's a carbonic anhydrase inhibitor.
se: Paraesthesia; Polyuria; Hypokalaemia; Metabolic acidosis; Kidney stones; Taste change
sewhy: Carbonic anhydrase inhibition causes bicarbonate loss in urine (metabolic acidosis, potassium loss, stones) and a diuresis. Like topiramate, which shares the mechanism, it causes paraesthesia and stones, and fizzy drinks taste flat.
ci: Sulfonamide allergy {hypersens} :: Cross-reactivity || No relation between them ~ It's a sulfonamide, so cross-reactivity is possible. | Causes hypokalaemia ~ That's a separate issue; here it's cross-reactivity. | Interacts with antibiotics ~ No; cross-reactivity.
ci: Hypokalaemia or hyponatraemia {ue} :: Worsens both || Corrects both ~ It worsens both. | Raises sodium, lowers potassium ~ It lowers both. | Masks both on blood tests ~ No; it worsens both.
ci: Severe renal or hepatic impairment {liver} :: Accumulation; ammonia rise can cause encephalopathy || Rapid clearance; loss of effect ~ It accumulates, and ammonia can rise. | Accumulation; causes hyperkalaemia ~ It lowers K⁺; the concern is ammonia and encephalopathy. | Directly hepatotoxic; causes jaundice ~ Not hepatotoxic; ammonia rises.
ci: Adrenal insufficiency {adrenal} :: Worsens electrolyte loss || Raises cortisol ~ No; it worsens electrolyte loss. | Corrects electrolytes ~ It worsens the loss. | Blocks steroid replacement ~ No; it worsens electrolyte loss.

## Pilocarpine
use: Acute angle-closure glaucoma (after IOP lowered) {eye-rx}
how: Muscarinic agonist → miosis opens the drainage angle
howx: Muscarinic antagonist → mydriasis opens the drainage angle ~ Dilating the pupil closes the angle; pilocarpine constricts it. | Muscarinic agonist → ↓ aqueous production ~ It increases outflow by constricting the pupil. | α2 agonist → miosis opens the drainage angle ~ It's a muscarinic agonist.
se: Brow ache; Blurred and dim vision (miosis)
sewhy: Pilocarpine contracts the ciliary muscle (brow ache, accommodation spasm) and the pupil, making vision dim and blurred.
ci: Acute anterior uveitis / iritis {redeye} :: Miosis worsens pain and promotes posterior synechiae || Mydriasis worsens pain and promotes anterior synechiae ~ Pilocarpine constricts the pupil, which promotes posterior synechiae. | Raises intraocular pressure ~ No; miosis worsens pain and synechiae. | Spreads the infection ~ Uveitis is usually not infective; miosis is the problem.

## Mydriatic eye drops | tropicamide, cyclopentolate
use: Dilating pupils for fundoscopy {eye}; Uveitis (cyclopentolate, for pain) {redeye}
how: Muscarinic antagonists → pupil dilation (± cycloplegia)
howx: Muscarinic agonists → pupil constriction ~ They block muscarinic receptors, dilating the pupil. | α1 antagonists → pupil dilation ~ α1 stimulation dilates (phenylephrine); tropicamide is antimuscarinic. | Muscarinic antagonists → pupil constriction (± accommodation) ~ Blocking the sphincter dilates the pupil and paralyses accommodation.
se: Blurred vision; Light sensitivity; Stinging; Acute angle-closure (narrow angles); Systemic antimuscarinic effects (children, cyclopentolate)
sewhy: The drops sting briefly. Dilated pupils let in more light (photophobia), cycloplegia blurs near vision, and dilation can close a narrow drainage angle. Absorbed drug can cause systemic antimuscarinic effects (flushing, tachycardia, confusion), especially cyclopentolate in children.
ci: Known or suspected angle-closure (narrow angles) {glaucoma} :: Dilation can trigger acute angle-closure || Constriction can trigger acute angle-closure ~ Dilation crowds the angle. | Dilation can trigger retinal detachment ~ The risk is acute angle-closure. | Dilation can trigger uveitis ~ No; acute angle-closure.
cau: Driving {eye} :: Don't drive until vision recovers || Drive only at night ~ Don't drive until vision recovers. | Safe to drive straight away ~ Vision is blurred; wait. | Wear sunglasses and drive ~ Don't drive until vision recovers.

## Steroid eye drops | prednisolone acetate, dexamethasone
use: Anterior uveitis {redeye}; After eye surgery
how: Topical anti-inflammatory
howx: Topical antibiotic ~ They're anti-inflammatory. | Topical antiviral ~ They're anti-inflammatory. | Topical anaesthetic ~ They're anti-inflammatory.
se: Raised IOP; Cataract; Infection
sewhy: Steroids reduce aqueous outflow (raised pressure), cause cataracts and suppress local immunity (infections such as herpes).
ci: Herpes simplex keratitis (dendritic ulcer) {redeye} :: Steroids let the virus spread → corneal perforation || Steroids kill the virus too fast → scarring ~ Steroids don't kill viruses; they let it spread. | Steroids raise IOP → glaucoma ~ A risk, but in HSV the danger is viral spread → perforation. | Steroids dilate the pupil → angle-closure ~ No; viral spread → perforation.
cau: Only with ophthalmology advice {eye-rx} :: Risk of steroid glaucoma and masking infection || Risk of retinal detachment and blindness ~ The risks are steroid glaucoma and masked infection. | Risk of systemic adrenal suppression only ~ The local risks are glaucoma and masked infection. | Risk of corneal allergy ~ No; steroid glaucoma and masked infection.

# fluids | Fluids & electrolytes

## Sodium chloride 0.9%
use: Resuscitation (500 mL bolus) {fluids}; Replacement; DKA {dka}; HHS {hypo}
how: Isotonic crystalloid that expands the ECF
howx: Colloid that stays in the blood vessels ~ It's a crystalloid that distributes through the whole ECF. | Hypertonic crystalloid that draws water out of cells ~ 0.9% is isotonic. | Isotonic crystalloid that expands the intracellular fluid ~ It stays in the ECF.
se: Fluid overload; Hyperchloraemic metabolic acidosis (large volumes); Hypernatraemia
sewhy: Its chloride concentration is higher than plasma, so large volumes cause hyperchloraemic acidosis, and too much sodium and water overloads the circulation.
ci: Fluid overload, decompensated heart failure {hf} :: Adds to pulmonary oedema || Causes hyponatraemia ~ No; it adds to pulmonary oedema. | Causes hyperkalaemia ~ No; it adds to pulmonary oedema. | Relieves pulmonary oedema ~ It worsens it.
cau: Hypernatraemia {ue} :: Adds sodium || Removes sodium ~ It adds sodium. | Adds potassium ~ No; sodium. | Adds chloride only ~ It adds sodium (and chloride).

## Glucose 5%
use: Free-water replacement; Maintenance (with saline and K⁺) {fluids}
how: Glucose is metabolised, leaving free water that spreads across all compartments
howx: Glucose stays in the blood, expanding plasma volume ~ Glucose is metabolised; the free water spreads everywhere. | Glucose is metabolised, leaving sodium that expands the ECF ~ It leaves free water, with no sodium. | Glucose draws water into the blood osmotically ~ It's metabolised, so the water spreads across all compartments.
se: Hyponatraemia (dilutional); Hyperglycaemia
sewhy: Once the glucose is used, it's free water, which dilutes sodium (hyponatraemia); it can also raise glucose in diabetics.
ci: Resuscitation of hypovolaemia {hypovol} :: Only ~1/12 stays in the circulation || All of it stays in the circulation ~ Only about a twelfth stays in the blood. | Causes hyperglycaemic coma ~ No; only ~1/12 stays in the circulation. | About half stays in the circulation ~ Only ~1/12.
ci: Hyponatraemia or raised ICP {ue} :: Free water worsens cerebral oedema || Sodium load worsens cerebral oedema ~ It contains no sodium; free water causes cerebral oedema. | Glucose causes seizures ~ No; free water worsens cerebral oedema. | Free water shrinks the brain ~ It swells the brain.
cau: Alcohol misuse before thiamine {alcohol} :: Glucose uses up thiamine → precipitates Wernicke's || Glucose causes alcohol withdrawal seizures ~ No; it uses up thiamine → Wernicke's. | Glucose triggers rebound hypoglycaemia ~ No; Wernicke's. | Glucose blocks thiamine absorption ~ It's not absorption; glucose metabolism uses up thiamine.

## Potassium chloride (IV)
use: Hypokalaemia; Maintenance fluids; DKA {dka}
how: Replaces potassium
howx: Removes excess chloride ~ It replaces potassium. | Replaces sodium ~ It replaces potassium. | Binds potassium in the gut ~ That's a binder (e.g. patiromer); IV KCl replaces K⁺.
se: Phlebitis; Hyperkalaemia; Arrhythmias if given fast
sewhy: Concentrated potassium irritates veins, and too much too fast disturbs cardiac repolarisation, causing arrhythmias and arrest.
ci: Hyperkalaemia {ue} :: Raises K⁺ further → cardiac arrest || Lowers K⁺ too fast → cramps ~ It raises K⁺ further. | Raises sodium → oedema ~ No; it raises K⁺. | Raises K⁺ further → seizures ~ The danger is cardiac arrest.
ci: An undiluted bolus or >10 mmol/h peripherally {ue} :: Fatal arrhythmias || Vein thrombosis ~ The danger is fatal arrhythmias. | Hypokalaemia ~ No; fatal arrhythmias. | Seizures ~ No; fatal arrhythmias.
ci: Anuria or severe renal failure {aki} :: K⁺ can't be excreted || K⁺ is excreted too fast ~ It can't be excreted. | Chloride causes acidosis ~ Not the main issue; K⁺ can't be excreted. | Potassium damages the kidneys ~ No; it can't be excreted.

## Calcium gluconate 10%
use: Hyperkalaemia with ECG changes (protects the heart) {ue}; Symptomatic hypocalcaemia {calcium}; Magnesium toxicity {preeclampsia}
how: Stabilises the cardiac membrane; replaces calcium
howx: Lowers serum potassium; replaces calcium ~ It doesn't lower K⁺; it stabilises the cardiac membrane. | Destabilises the cardiac membrane; removes calcium ~ It stabilises the membrane and replaces calcium. | Binds phosphate in the gut; replaces calcium ~ IV calcium gluconate stabilises the heart.
se: Bradycardia or arrhythmia if fast; Tissue necrosis on extravasation
sewhy: Rapid calcium affects cardiac conduction (bradycardia, arrhythmias, especially with digoxin), and it damages tissue if it leaks.
ci: Hypercalcaemia {calcium} :: Raises calcium further || Lowers calcium ~ It raises calcium. | Raises phosphate ~ No; calcium. | Causes hypokalaemia ~ No; it raises calcium further.
cau: Digoxin toxicity {arrhythmia} :: Calcium potentiates digoxin arrhythmias || Calcium neutralises digoxin ~ It potentiates digoxin arrhythmias. | Calcium lowers digoxin levels ~ No; it potentiates arrhythmias. | Calcium causes hyperkalaemia ~ No; it potentiates digoxin arrhythmias.

## Magnesium sulfate
use: Eclampsia and severe pre-eclampsia {preeclampsia}; Fetal neuroprotection <30 weeks {labour}; Acute severe asthma (2 g IV) {asthma-acute}; Torsades de pointes {arrhythmia}
how: Calcium antagonism at neuromuscular junction and smooth muscle; membrane stabilisation
howx: Calcium agonism at neuromuscular junction and smooth muscle; membrane excitation ~ Magnesium antagonises calcium and stabilises membranes. | Potassium channel opening in neurons; diuretic effect ~ It antagonises calcium. | GABA-A enhancement in the brain; sedation ~ Not GABA; calcium antagonism and membrane stabilisation.
se: Flushing; Hypotension; Toxicity: loss of reflexes, respiratory depression, cardiac arrest (antidote: calcium gluconate)
sewhy: Magnesium relaxes smooth muscle and blocks calcium at the NMJ: flushing and hypotension, then loss of reflexes, respiratory depression and cardiac arrest in toxicity; calcium gluconate reverses it.
ci: Myasthenia gravis {myasthenia} :: Blocks acetylcholine release → crisis || Boosts acetylcholine release → cholinergic crisis ~ It blocks ACh release, worsening weakness. | Destroys acetylcholine receptors ~ No; it blocks ACh release. | Lowers pyridostigmine levels ~ No; it blocks ACh release.
ci: Heart block {heartblock} :: Slows conduction || Speeds conduction ~ It slows conduction. | Causes coronary spasm ~ It relaxes smooth muscle; it slows conduction. | Raises potassium ~ No; it slows conduction.
cau: Renal impairment {ckd} :: Accumulates: monitor reflexes and RR || Cleared faster: double the dose ~ It accumulates; monitor reflexes and breathing. | Accumulates: monitor blood glucose ~ Monitor reflexes and respiratory rate. | Nephrotoxic: stop it ~ Not nephrotoxic; it accumulates.

## Thiamine | IV/IM thiamine (previously Pabrinex), oral thiamine
use: Alcohol misuse, suspected Wernicke's {alcohol}; Refeeding risk {refeeding}
how: Replaces vitamin B1, a cofactor in glucose metabolism
howx: Replaces vitamin B12, a cofactor in myelin synthesis ~ It's vitamin B1, needed for glucose metabolism. | Replaces vitamin B6, a cofactor in neurotransmitter synthesis ~ It's vitamin B1. | Replaces vitamin B1, a cofactor in fat storage ~ B1 is a cofactor in glucose metabolism.
se: Anaphylaxis with IV (rare)
sewhy: IV thiamine (Pabrinex, now largely replaced by other thiamine injections) rarely causes anaphylaxis, so give it slowly with resuscitation facilities; the benefit far outweighs the risk.
cau: Give before glucose in alcohol misuse {alcohol} :: Glucose without thiamine can precipitate Wernicke's encephalopathy || Glucose without thiamine can precipitate hypoglycaemia ~ The risk is Wernicke's encephalopathy. | Thiamine without glucose causes seizures ~ No; glucose first can precipitate Wernicke's. | Glucose without thiamine can precipitate delirium tremens ~ DTs come from alcohol withdrawal; glucose without thiamine precipitates Wernicke's.
