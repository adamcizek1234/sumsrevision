# Anatomy spotter stations. Each view is one picture of the Z-Anatomy models; each "+" line is a pin on it.
# = id | title | region | azimuth elevation (0 front, 90 the body's left, 180 back) | render options
# show: / frame: / ghost: / cut:   which meshes to draw (sk bones, mu muscles, ne nerves, va vessels, vi organs, jo joints);
#   hf is the female pelvis and breast from the Human Reference Atlas; it is a different body, so never mix it with the others;
#   lu is the pelvic floor and perineum of a man from Leiden; it is the same body as Z-Anatomy, so they can share a picture;
# whole: the rest of the limb or region, drawn pale grey behind the model, for the second picture that shows the whole thing.
#   The app opens on that picture and zooms in to the close-up. Views that already show everything have no whole: line.
#   [uncut] keeps the grey parts whole where the view is cut; [tight] frames the grey parts only, not every long vessel or nerve; [far] leaves them out of the close-up;
#   after " | " come parts drawn at their true depth; "whole: self" adds no grey parts. @arm, @leg, @head … are sets.
#   a plain name means the left-side one, ">" the right, "!" both, /…/ a pattern, @… a set.
# + system: mesh name | what it is (never shown before answering) | reference entry | pin position in the shape (0-1 0-1)
#   "part" before the position: the pin marks only a part of that mesh, so no outline is shown with the answer.
#   "lb:" pins a bony landmark at the tip of the model's own label, "at:" pins a muscle attachment area.
# LO | question | marking (a / b + c = (a or b) and c) | model answer | why
# N, X and A stand for the nerve supply, action and arterial supply of the pinned muscle.
# Questions never name the pinned structure. spotter/README.md says how pictures and checks are made.

# ---------------------------------------------------------------- UPPER LIMB
= shoulder-back | Shoulder, from behind | upper | 180 5 | pad .02
whole: sk: @arm
frame: sk: Scapula; mu: Teres major muscle
show: sk: Scapula, Humerus, Clavicle, Ulna, Radius, @ribs, @tspine; mu: Supraspinatus muscle, Infraspinatus muscle, Teres minor muscle, Teres major muscle, Long head of triceps brachii, Lateral head of triceps brachii, Medial head of triceps brachii
+ mu: Supraspinatus muscle | Supraspinatus | m-supraspinatus
a-107-8 | Name the movement of the arm that the pinned muscle starts, and its nerve supply. | abduct + suprascapular | Abduction (the first 15°); suprascapular nerve (C5–C6). | Deltoid takes over after about 15°, so a full tear makes it hard to start lifting the arm.
a-107-8 | The tendon of the pinned muscle is often squeezed as the arm is lifted. Which bony process does it pass under? | acromion / acromial | The acromion. | This is subacromial impingement: a painful arc at about 60–120° of abduction.
+ mu: Infraspinatus muscle | Infraspinatus | m-infraspinatus
a-107-6 | X | ~latrot | Lateral (external) rotation of the arm. | Test it with the elbow bent to 90° and tucked in, pushing outwards.
a-107-12 | The nerve to the pinned muscle is trapped at the spinoglenoid notch, beyond its branch to supraspinatus. Which movement of the arm is weak? | ~latrot | Lateral (external) rotation. | Only infraspinatus loses its supply there, so abduction is spared. Trapping at the suprascapular notch would affect both muscles.
+ mu: Teres minor muscle | Teres minor | m-teres-minor
a-107-14 | N | axillary | The axillary nerve (C5–C6). | It is the only rotator cuff muscle supplied by the axillary nerve, which also supplies deltoid.
a-107-9 | Name one injury to the shoulder that puts the nerve of the pinned muscle at risk. | dislocat / surgical neck / neck of the humerus / humeral neck | Shoulder dislocation, or a fracture of the surgical neck of the humerus. | The axillary nerve winds round the surgical neck, just below the joint capsule.
+ mu: Teres major muscle | Teres major | m-teres-major
a-107-14 | N | lower subscapular / inferior subscapular | The lower subscapular nerve (C5–C6). | A branch of the posterior cord that also supplies part of subscapularis.
a-107-6 | Name one action of the pinned muscle on the arm. | ~medrot / adduct / extend / extens | Medial rotation, adduction and extension of the arm. | It works with latissimus dorsi, and is not part of the rotator cuff.
+ mu: Long head of triceps brachii | Long head of triceps | m-triceps-brachii | .7 .35
a-107-10 | Name the nerve and the artery that pass through the space just lateral to the pinned muscle, between teres minor and teres major. | axillary + circumflex humeral | The axillary nerve and the posterior circumflex humeral artery. | This is the quadrangular space. Its lateral edge is the surgical neck of the humerus.
y2-220-22 | A patient cannot straighten the elbow because the nerve to the pinned muscle is cut in the axilla. Name the nerve. | radial | The radial nerve (C5–T1). | Injury in the mid-shaft of the humerus usually spares triceps, because its branches leave higher up.

= shoulder-back-deep | Shoulder and arm, from behind, muscles removed | upper | 190 5 | fn .08 fv .05 pad .06
whole: sk: @arm
frame: va: Deep brachial artery; ne: Suprascapular nerve; sk: Scapula
show: sk: Scapula, Humerus, Clavicle, Ulna, Radius; ne: Axillary nerve, Radial nerve, Suprascapular nerve; va: Posterior circumflex humeral artery, Deep brachial artery, Axillary artery, Brachial artery, Circumflex scapular artery
+ ne: Axillary nerve | Axillary nerve | n-axillary-nerve | .15 1
a-107-14 | Name the two muscles supplied by the pinned nerve. | deltoid + teres minor | Deltoid and teres minor. | Losing it weakens abduction beyond 15° and lateral rotation.
a-107-15 | Where would you test the skin supplied by the pinned nerve? | regimental / badge / deltoid / lateral shoulder / upper lateral arm / upper outer arm / lateral upper arm | Over the lower deltoid (the regimental badge area). | Test it before and after reducing a dislocated shoulder.
+ ne: Radial nerve | Radial nerve | n-radial-nerve | .5 .5
a-107-15 | The pinned nerve is damaged at the pin. Name the sign you would see at the wrist. | wrist drop / drop wrist / dropped wrist / cannot extend / loss of extension | Wrist drop. | The wrist and finger extensors are lost. Triceps is mostly spared, because its branches leave higher up. | was: The pinned nerve is damaged at this point. Name the sign you would see at the wrist.
a-107-15 | Where on the hand would you test sensation in the territory of the pinned nerve? | web / snuff / back of the thumb / base of the thumb / dorsum of the hand / back of the hand / dorsal hand / between the thumb and index | The skin over the first dorsal web space. | The superficial branch supplies the back of the lateral hand. The first web has the least overlap with other nerves.
+ ne: Suprascapular nerve | Suprascapular nerve | n-suprascapular-nerve
a-107-11 | From which part of the brachial plexus does the pinned nerve arise? | upper trunk / superior trunk | The upper trunk (C5–C6). | It is one of the few branches of a trunk; the nerve to subclavius is the other.
a-107-14 | Name the two muscles supplied by the pinned nerve. | supraspinatus + infraspinatus | Supraspinatus and infraspinatus. | It passes through the suprascapular notch, then the spinoglenoid notch.
+ va: Deep brachial artery | Profunda brachii artery | a-profunda-brachii-artery | .3 .7
y2-220-23 | Which muscle compartment does the pinned artery supply? | posterior / triceps / extensor | The posterior compartment of the arm (triceps). | It runs with the radial nerve in the radial (spiral) groove, then joins the anastomosis round the elbow.

= shoulder-front | Shoulder and chest wall, from the front, outer muscle layer removed | upper | 15 0 |
whole: sk: @arm
frame: sk: Scapula; mu: Serratus anterior muscle, Coracobrachialis muscle
show: sk: Scapula, Humerus, Clavicle, @ribs, @tspine; mu: Subscapularis muscle, Serratus anterior muscle, Pectoralis minor muscle, Coracobrachialis muscle, Short head of biceps brachii, Long head of biceps brachii, Subclavius muscle
+ mu: Serratus anterior muscle | Serratus anterior | m-serratus-anterior
a-107-15 | The nerve to the pinned muscle is cut during axillary surgery. What happens to the scapula when the patient pushes against a wall? | wing | It wings: the medial border lifts off the chest wall. | The long thoracic nerve (C5–C7) runs on the surface of the muscle, so it is easy to damage.
a-107-6 | Name the action of the pinned muscle that lets you raise the arm above the head. | superior rotat / superiorly rotat / upward rotat / upwardly rotat / rotat | Upward rotation of the scapula (with trapezius). | It also protracts the scapula, as in a punch.
+ mu: Subscapularis muscle | Subscapularis | m-subscapularis
a-107-8 | N | subscapular | The upper and lower subscapular nerves (C5–C6). | Both are branches of the posterior cord.
a-107-6 | X | ~medrot | Medial (internal) rotation of the arm. | It is the only rotator cuff muscle that rotates medially, and the only one inserting on the lesser tubercle.
+ mu: Pectoralis minor muscle | Pectoralis minor | m-pectoralis-minor
a-107-10 | Which artery is divided into three parts by the pinned muscle? | axillary | The axillary artery. | The parts are proximal, deep and distal to the muscle, with 1, 2 and 3 branches.
y2-228-24 | Axillary lymph nodes are described as levels I to III by their position around the pinned muscle. Which level lies medial to it? | 3 / iii / apical | Level III (the apical nodes). | Level I is lateral to the muscle and level II is behind it.
+ mu: Coracobrachialis muscle | Coracobrachialis | m-coracobrachialis
y2-220-22 | Which nerve pierces the pinned muscle and supplies it? | musculocutaneous | The musculocutaneous nerve (C5–C7). | It then runs between biceps and brachialis, supplies both, and ends as skin sensation on the lateral forearm.

= chest-front | Chest and shoulder, from the front | upper | 10 0 | fv .08
whole: sk: @arm
frame: sk: Clavicle; mu: /^(Clavicular|Sternocostal) head of pectoralis major muscle\.l$/, /part of deltoid muscle\.l$/
show: sk: Scapula, Humerus, Clavicle, @ribsall, @tspine; mu: /^(Clavicular|Sternocostal) head of pectoralis major muscle\.l$/, /^\(Abdominal part of pectoralis major muscle\)\.l$/, /part of deltoid muscle\.l$/, Long head of biceps brachii, Short head of biceps brachii, Serratus anterior muscle; va: Cephalic vein
+ mu: Sternocostal head of pectoralis major muscle | Pectoralis major | m-pectoralis-major
a-107-6 | Name two actions of the pinned muscle on the arm. | adduct + ~medrot | Adduction and medial rotation. | The clavicular head also flexes the arm.
a-107-14 | N | pectoral | The medial and lateral pectoral nerves (C5–T1). | They are named after the cord they come from, not where they lie.
y2-228-23 | A breast cancer has become fixed when the patient tenses the pinned muscle. Name the layer it must have crossed. | fascia / retromammary | The deep (pectoral) fascia, beyond the retromammary space. | A normal breast moves freely over the muscle; fixity suggests invasion of the chest wall side.
+ mu: Acromial part of deltoid muscle | Deltoid (middle fibres) | m-deltoid
a-107-6 | Which movement do the pinned fibres produce, and over roughly what range? | abduct + 90 | Abduction, from about 15° to 90°. | Supraspinatus starts abduction. Above 90° the scapula must rotate (trapezius and serratus anterior).
a-107-15 | The pinned muscle is wasted after a fall. Which nerve is damaged? | axillary | The axillary nerve (C5–C6). | The shoulder looks squared off, as it does in anterior dislocation.
+ va: Cephalic vein | Cephalic vein | | .6 .15
y2-220-26 | Into which vein does the pinned vessel drain? | axillary | The axillary vein. | It pierces the clavipectoral fascia after running in the groove between deltoid and pectoralis major.
y2-220-27 | The pinned vessel can be used to place a pacemaker lead. In which groove is it found? | deltopectoral / deltoid + pectoral | The deltopectoral groove. | It lies between deltoid and pectoralis major, a constant position.

= back-muscles | Back: superficial muscles on the left, deeper muscles on the right | upper | 180 0 |
whole: sk: @body
frame: mu: /part of trapezius muscle\.l$/, Latissimus dorsi muscle, Rhomboid major muscle>, Levator scapulae>
show: sk: Occipital bone, Scapula!, Humerus!, Clavicle!, @ribsall, @spine, Hip bone!, Sacrum; mu: /part of trapezius muscle\.l$/, Latissimus dorsi muscle, Rhomboid major muscle>, Rhomboid minor muscle>, Levator scapulae>, Iliocostalis lumborum muscle>, Iliocostalis thoracis muscle>, Longissimus thoracis muscle>, Spinalis thoracis muscle>, Scapular spinal part of deltoid muscle
+ mu: Transverse part of trapezius muscle | Trapezius | m-trapezius
a-127-13 | Name the cranial nerve that supplies the pinned muscle, and the bedside test for it. | accessory / xi / 11 / eleven + shrug / elevat | The accessory nerve (CN XI); ask the patient to shrug against resistance. | It crosses the posterior triangle just under the skin, so a lymph node biopsy there can cut it.
a-107-6 | Name the action on the scapula of the fibres that are pinned. | retract / adduct / pull back | Retraction. | The upper fibres elevate, the lower fibres depress, and together they rotate the scapula upwards.
+ mu: Latissimus dorsi muscle | Latissimus dorsi | m-latissimus-dorsi
a-107-14 | N | thoracodorsal / middle subscapular | The thoracodorsal nerve (C6–C8). | It comes from the posterior cord and crosses the axilla, so it is at risk in axillary clearance.
a-107-6 | Name the three actions of the pinned muscle on the arm. | extend / extens + adduct + ~medrot | Extension, adduction and medial rotation. | It pulls the trunk up when climbing.
+ mu: Rhomboid major muscle> | Rhomboid major | m-rhomboid-major
a-107-14 | N | dorsal scapular | The dorsal scapular nerve (C4–C5). | It comes straight from the C5 root and also supplies rhomboid minor and levator scapulae.
a-107-6 | X | retract / adduct | Retraction of the scapula. | It also rotates the scapula so the glenoid faces down.
+ mu: Levator scapulae> | Levator scapulae | m-levator-scapulae
a-107-6 | X | elevat / raise / lift / shrug | Elevation of the scapula. | It works with the upper fibres of trapezius, so shrugging is weak, not lost, if CN XI is cut.
+ mu: Longissimus thoracis muscle> | Longissimus (erector spinae) | m-longissimus
a-133-9 | Name the group the pinned muscle belongs to and its action when both sides contract. | erector + extend / extens | Erector spinae; extension of the vertebral column. | One side alone bends the column to that side. The nerve supply is from posterior rami.

= plexus-front | Nerves of the neck and axilla, from the front | upper | 5 5 | fn .07 pad .09
whole: sk: @arm
frame: ne: Superior trunk of brachial plexus, Inferior trunk of brachial plexus, Posterior cord of brachial plexus; sk: Scapula
show: sk: Scapula, Humerus, @cspine, Vertebra T1, Vertebra T2, Vertebra T3, Vertebra T4, First rib, Second rib, Third rib, Fourth rib, Fifth rib; ne: /brachial plexus\.l$/, Long thoracic nerve, Dorsal scapular nerve, Suprascapular nerve, Musculocutaneous nerve, Median nerve, Ulnar nerve, Radial nerve, Axillary nerve, Thoracodorsal nerve, Medial pectoral nerve, Lateral pectoral nerve, Medial antebrachial cutaneous nerve, Medial brachial cutaneous nerve
+ ne: Superior trunk of brachial plexus | Upper trunk of the brachial plexus
a-107-11 | Which nerve roots form the pinned structure? | 5 + 6 | C5 and C6. | They join at the lateral border of scalenus medius.
a-107-12 | The pinned structure is torn when the neck and shoulder are forced apart. Name the palsy, or describe the posture of the arm. | erb / waiter / adduct + pronat | Erb's palsy: arm adducted and medially rotated, elbow extended, forearm pronated (waiter's tip). | Abductors, lateral rotators and biceps are lost. It follows a difficult birth or a fall from a motorbike.
+ ne: Inferior trunk of brachial plexus | Lower trunk of the brachial plexus
a-107-12 | Damage to the pinned structure mostly affects which muscles? | intrinsic / small muscles + hand / hand | The intrinsic muscles of the hand (C8–T1). | This is Klumpke's palsy, with a claw hand. Horner's syndrome may be added if T1 is hit close to the cord.
a-107-12 | A tumour at the apex of the lung invades the pinned structure. Name the tumour. | pancoast / superior sulcus | A Pancoast (superior sulcus) tumour. | It causes pain and wasting along C8–T1, often with Horner's syndrome.
+ ne: Posterior cord of brachial plexus | Posterior cord of the brachial plexus
a-107-11 | Name the two terminal branches of the pinned structure. | axillary + radial | The axillary and radial nerves. | Its other branches are the upper and lower subscapular nerves and the thoracodorsal nerve.
+ ne: Long thoracic nerve | Long thoracic nerve | n-long-thoracic-nerve | .5 .8
a-107-15 | Name the muscle supplied by the pinned nerve and the sign when it is damaged. | serratus anterior + wing | Serratus anterior; winging of the scapula. | Roots C5–C7. It is at risk in axillary clearance and chest drain insertion.
+ ne: Musculocutaneous nerve | Musculocutaneous nerve | n-musculocutaneous-nerve
a-107-14 | Name the three muscles supplied by the pinned nerve. | biceps + brachialis + coracobrachialis | Biceps brachii, brachialis and coracobrachialis. | It is the terminal branch of the lateral cord.
a-107-15 | Name the area of skin that goes numb if the pinned nerve is cut. | lateral forearm / lateral + forearm / radial side + forearm | The lateral side of the forearm. | It ends as the lateral cutaneous nerve of the forearm.

= axilla-arteries | Arteries of the shoulder, from the front | upper | 0 0 | fv .06
whole: sk: @arm
frame: va: Axillary artery, Lateral thoracic artery, Suprascapular artery, Left subclavian artery, Anterior circumflex humeral artery
show: sk: Scapula, Humerus, @ribs, @tspine, Vertebra C7, Vertebra C6; va: Left subclavian artery, Axillary artery, Thoraco-acromial artery, Pectoral branches of thoraco-acromial artery, Lateral thoracic artery, Subscapular artery, Thoracodorsal artery, Circumflex scapular artery, Anterior circumflex humeral artery, Posterior circumflex humeral artery, Brachial artery, Deep brachial artery, Suprascapular artery, Thyrocervical trunk, Internal thoracic artery, Aortic arch, Left common carotid artery, Vertebral artery
+ va: Axillary artery | Axillary artery | a-axillary-artery | .8 .6
+ va: Lateral thoracic artery | Lateral thoracic artery | a-lateral-thoracic-artery | .5 .6
y2-228-23 | Which gland does the pinned artery help to supply? | breast / mammary | The breast. | It supplies the lateral part. The internal thoracic artery supplies most of the medial part.
+ va: Subscapular artery | Subscapular artery | a-subscapular-artery
y2-220-23 | Name the two terminal branches of the pinned vessel. | circumflex scapular + thoracodorsal | The circumflex scapular and thoracodorsal arteries. | It is the largest branch of the axillary artery.
+ va: Posterior circumflex humeral artery | Posterior circumflex humeral artery | a-posterior-circumflex-humeral-artery | .7 .5
y2-220-23 | Which artery gives rise to the pinned vessel? | axillary | The axillary artery (third part). | It meets the anterior circumflex humeral artery around the surgical neck.
y2-220-33 | Fracture of which part of the humerus is most likely to tear the pinned vessel? | surgical neck | The surgical neck. | The vessel runs right round it with the axillary nerve.
+ va: Suprascapular artery | Suprascapular artery | a-suprascapular-artery
y2-220-24 | The axillary artery is tied off proximally. The pinned vessel keeps the arm alive by joining which branch of the subscapular artery? | circumflex scapular | The circumflex scapular artery. | The scapular anastomosis links the first part of the subclavian artery with the third part of the axillary artery.
y2-220-23 | Name the arterial trunk that gives rise to the pinned vessel. | thyrocervical | The thyrocervical trunk (from the subclavian artery). | The trunk also gives the inferior thyroid and transverse cervical arteries.
+ va: Internal thoracic artery | Internal thoracic artery | a-internal-thoracic-artery | .5 .5
a-134-2 | The pinned vessel is often used in cardiac surgery. What for? | bypass / graft / cabg | As a graft for coronary artery bypass, usually to the left anterior descending artery. | It ends by dividing into the superior epigastric and musculophrenic arteries.

= arm-front | Arm, from the front | upper | 0 0 | w 640 h 800
whole: sk: @arm
frame: sk: Humerus; mu: Superficial head of pronator teres
show: sk: Scapula, Humerus, Clavicle, Ulna, Radius; mu: Long head of biceps brachii, Short head of biceps brachii, Brachialis muscle, Coracobrachialis muscle, Brachioradialis muscle, Superficial head of pronator teres, Extensor carpi radialis longus, Lateral head of triceps brachii, Long head of triceps brachii, Medial head of triceps brachii
+ mu: Long head of biceps brachii | Biceps brachii (long head) | m-biceps-brachii | .5 .5
y2-220-20 | Apart from bending the elbow, name the action of the pinned muscle on the forearm. | supinat | Supination. | It is strongest with the elbow bent, as when turning a screwdriver.
a-109-9 | Name the main spinal root tested by tapping the tendon of the pinned muscle. | 5 / 6 | C5 (with C6). | The tendon tested is at the elbow; the nerve is the musculocutaneous.
+ mu: Brachialis muscle | Brachialis | m-brachialis
y2-220-20 | X | flex | Flexion of the elbow. | It is the strongest flexor in any forearm position, because it pulls on the ulna.
y2-220-22 | Name the nerve that gives the main supply to the pinned muscle. | musculocutaneous | The musculocutaneous nerve. | A small lateral part gets a branch of the radial nerve.
+ mu: Brachioradialis muscle | Brachioradialis | m-brachioradialis
y2-220-20 | Name the nerve that supplies the pinned muscle, and its action. | radial + flex | The radial nerve; it flexes the elbow. | It is the exception: a flexor supplied by the nerve of the extensors. It works best with the forearm half pronated.
a-109-9 | Tapping the distal tendon of the pinned muscle tests which spinal root? | 6 / 5 | C6 (with C5). | The reflex is elicited just above the radial styloid.
+ mu: Superficial head of pronator teres | Pronator teres | m-pronator-teres
a-113-2 | N | median | The median nerve (C6–C7). | The nerve passes between the two heads and can be trapped there.
y2-220-21 | Which border of the cubital fossa does the pinned muscle form? | medial | The medial border. | Brachioradialis forms the lateral border, and a line between the epicondyles the top.

= cubital | Elbow, from the front | upper | -5 0 | fn .1 fv .08
whole: sk: @arm
frame: mu: Superficial head of pronator teres; jo: Articular capsule of elbow joint
show: sk: Humerus, Ulna, Radius; mu: Brachialis muscle, Long head of biceps brachii, Short head of biceps brachii, Superficial head of pronator teres, Supinator; ne: Median nerve, Radial nerve, Superficial branch of radial nerve, Deep branch of radial nerve; va: Brachial artery, Radial artery, Ulnar artery, Median cubital vein, Cephalic vein, Basilic vein
+ va: Brachial artery | Brachial artery | a-brachial-artery
y2-220-21 | Name the two terminal branches of the pinned vessel. | radial + ulnar | The radial and ulnar arteries. | It divides at the neck of the radius, in the cubital fossa.
y2-220-33 | A child breaks the lower end of the humerus and damages the pinned vessel. Name the late deformity of the forearm that may follow. | volkmann / ischaemic contracture / ischemic contracture / contracture | Volkmann's ischaemic contracture. | Supracondylar fractures can trap or tear the brachial artery, so check the radial pulse and capillary refill.
+ ne: Median nerve | Median nerve | n-median-nerve
y2-220-31 | The pinned nerve is cut at the pin. What sign appears when the patient tries to make a fist? | benediction / blessing / index | The hand of benediction: the index and middle fingers stay straight. | Flexor digitorum superficialis and the lateral half of profundus are lost. A carpal tunnel lesion does not cause this. | was: The pinned nerve is cut at this level. What sign appears when the patient tries to make a fist?
y2-220-21 | At the pin, is the pinned nerve medial or lateral to the brachial artery? | medial | Medial. | From lateral to medial: Tendon of biceps, brachial Artery, median Nerve (TAN). | was: Is the pinned nerve medial or lateral to the brachial artery at this level?
+ va: Median cubital vein | Median cubital vein | | .45 .1
y2-220-27 | Name the structure that protects the brachial artery and median nerve when blood is taken from the pinned vessel. | bicipital / aponeurosis | The bicipital aponeurosis. | It runs from the biceps tendon to the deep fascia of the medial forearm.
y2-220-26 | Name the two veins that the pinned vessel connects. | cephalic + basilic | The cephalic and basilic veins. | It is the usual site for venepuncture because it is large and well fixed.

= forearm-front | Forearm, from the front, superficial muscles | upper | 0 0 | w 560 h 800
whole: sk: @arm
frame: sk: Radius, Ulna; mu: Superficial head of pronator teres
show: sk: Humerus, Ulna, Radius, @hand; mu: Superficial head of pronator teres, Flexor carpi radialis, Palmaris longus muscle, Humeral head of flexor carpi ulnaris, Ulnar head of flexor carpi ulnaris, Humero-ulnar head of flexor digitorum superficialis, Radial head of flexor digitorum superficialis, Flexor pollicis longus, Brachioradialis muscle
+ mu: Flexor carpi radialis | Flexor carpi radialis | m-flexor-carpi-radialis
a-113-3 | Name the two movements the pinned muscle produces at the wrist. | flex + abduct / radial deviat | Flexion and abduction (radial deviation). | Its tendon is a landmark: the radial pulse is just lateral to it.
a-113-2 | N | median | The median nerve (C6–C7). | All the superficial forearm flexors are median, except flexor carpi ulnaris.
+ mu: Humeral head of flexor carpi ulnaris | Flexor carpi ulnaris | m-flexor-carpi-ulnaris
a-113-13 | N | ulnar | The ulnar nerve (C7–T1). | The nerve enters the forearm between its two heads (the cubital tunnel).
a-113-3 | Name the carpal bone on which the pinned muscle inserts. | pisiform | The pisiform. | It carries on to the hook of the hamate and the base of the fifth metacarpal as ligaments.
+ mu: Humero-ulnar head of flexor digitorum superficialis | Flexor digitorum superficialis | m-flexor-digitorum-superficialis
a-113-8 | Flexor digitorum profundus bends the joint at the fingertip. Which finger joint does the pinned muscle mainly flex? | proximal interphalangeal / pip / pipj / proximal ip | The proximal interphalangeal (PIP) joint. | Test it by holding the other fingers straight. It is supplied by the median nerve. | was: Name the finger joint that the pinned muscle flexes and flexor digitorum profundus passes on from.
+ mu: Palmaris longus muscle | Palmaris longus | m-palmaris-longus
a-113-8 | The tendon of the pinned muscle is often used as a graft. Which nerve lies just deep to it at the wrist? | median | The median nerve. | The muscle is missing in about 1 in 7 people, so check for it before planning a graft.

= forearm-front-deep | Forearm, from the front, deep structures | upper | 0 0 | w 560 h 800 fn .07 fv .06
whole: sk: @arm
frame: sk: Radius, Ulna
show: sk: Humerus, Ulna, Radius, @hand; jo: Interosseous membrane of forearm; mu: Flexor digitorum profundus, Flexor pollicis longus, Pronator quadratus, Supinator; ne: Median nerve, Anterior interosseous nerve of forearm; va: Radial artery, Ulnar artery, Brachial artery, Common interosseous artery
+ mu: Flexor digitorum profundus | Flexor digitorum profundus | m-flexor-digitorum-profundus
a-113-8 | The pinned muscle has two nerve supplies. Name them. | ulnar + median / anterior interosseous | The ulnar nerve (ring and little fingers) and the anterior interosseous branch of the median nerve (index and middle). | It is the only muscle that flexes the distal interphalangeal joints.
+ mu: Flexor pollicis longus | Flexor pollicis longus | m-flexor-pollicis-longus
a-113-8 | Name the action of the pinned muscle and the nerve that supplies it. | flex + anterior interosseous / median | Flexion of the thumb (interphalangeal joint); anterior interosseous nerve. | If the nerve is damaged the patient cannot make an OK sign.
+ mu: Pronator quadratus | Pronator quadratus | m-pronator-quadratus
a-113-2 | N | anterior interosseous / median | The anterior interosseous nerve (from the median nerve). | It is the main pronator, helped by pronator teres when force or speed is needed.
+ va: Ulnar artery | Ulnar artery | a-ulnar-artery | .9 .9
a-113-16 | Name the arch in the hand that the pinned vessel mainly forms. | superficial | The superficial palmar arch. | The radial artery mainly forms the deep arch. Allen's test checks that both feed the hand.
+ va: Radial artery | Radial artery | a-radial-artery | .5 .75
y2-220-25 | Name the tendon just medial to the pinned vessel where its pulse is felt. | flexor carpi radialis / fcr | Flexor carpi radialis. | The artery is pressed against the lower end of the radius here.

= forearm-back | Forearm, from behind | upper | 180 0 | w 560 h 800
whole: sk: @arm
frame: sk: Radius, Ulna; mu: Extensor carpi radialis brevis
show: sk: Humerus, Ulna, Radius, @hand; mu: Extensor digitorum, Extensor digiti minimi, Humeral head of extensor carpi ulnaris, Ulnar head of extensor carpi ulnaris, Extensor carpi radialis longus, Extensor carpi radialis brevis, Abductor pollicis longus, Extensor pollicis brevis, Extensor pollicis longus, Extensor indicis, Anconeus muscle, Brachioradialis muscle, Supinator
+ mu: Extensor digitorum | Extensor digitorum | m-extensor-digitorum
a-113-8 | N | posterior interosseous / radial / deep branch | The posterior interosseous nerve (deep branch of the radial nerve, C7–C8). | Damage causes finger drop, but the wrist can still extend.
a-113-8 | Name the finger joints that the pinned muscle mainly extends. | metacarpophalangeal / mcp / mcpj / knuckle | The metacarpophalangeal joints. | The interossei and lumbricals finish the job by extending the interphalangeal joints.
+ mu: Extensor carpi radialis brevis | Extensor carpi radialis brevis | m-extensor-carpi-radialis-brevis | .5 .5
a-113-3 | Name the overuse condition that affects the origin of the pinned muscle. | tennis elbow / lateral epicondyl | Lateral epicondylitis (tennis elbow). | The common extensor origin is at the lateral epicondyle, and this tendon is the one usually involved.
a-113-9 | Name the movement at the wrist, produced by the pinned muscle, that is needed for a strong power grip. | extend / extens | Extension. | An extended wrist lets the long finger flexors grip hard, so wrist drop makes the grip weak.
+ mu: /^(Humeral|Ulnar) head of extensor carpi ulnaris\.l$/ | Extensor carpi ulnaris | m-extensor-carpi-ulnaris
a-113-3 | Name the two movements the pinned muscle produces at the wrist. | extend / extens + adduct / ulnar deviat | Extension and adduction (ulnar deviation). | It is supplied by the posterior interosseous nerve.
+ mu: Abductor pollicis longus | Abductor pollicis longus | m-abductor-pollicis-longus
a-113-17 | The tendon of the pinned muscle and its neighbour are painful when the thumb is folded in and the wrist bent to the ulnar side. Name the condition. | quervain | De Quervain's tenosynovitis. | It affects abductor pollicis longus and extensor pollicis brevis in the first extensor compartment.
+ mu: Extensor pollicis longus | Extensor pollicis longus | m-extensor-pollicis-longus
a-113-17 | Which border of the anatomical snuffbox does the tendon of the pinned muscle form? | medial / ulnar / posterior | The medial (ulnar, or posterior) border. | Abductor pollicis longus and extensor pollicis brevis form the lateral border.
a-113-8 | The tendon of the pinned muscle snaps weeks after a wrist fracture. Name the bone that was broken. | radius / colles / radial | The distal radius. | The tendon hooks round the dorsal (Lister's) tubercle, where it frays. The patient cannot lift the thumb off a flat table.

= hand-palm | Palm, superficial muscles | upper | 0 0 |
whole: sk: @arm
frame: mu: Abductor pollicis brevis, Abductor digiti minimi of hand, Lumbrical muscles of hand; sk: Pisiform bone, Lunate bone
show: sk: Ulna, Radius, @hand; mu: Abductor pollicis brevis, Superficial head of flexor pollicis brevis, Opponens pollicis muscle, Abductor digiti minimi of hand, Flexor digiti minimi of hand, Opponens digiti minimi muscle of hand, Lumbrical muscles of hand, Transverse head of adductor pollicis, Oblique head of adductor pollicis, Flexor digitorum profundus, Flexor pollicis longus, Dorsal interossei muscles of hand, Palmar interossei muscles, Humero-ulnar head of flexor digitorum superficialis
+ mu: Abductor pollicis brevis | Abductor pollicis brevis | m-abductor-pollicis-brevis
a-113-10 | The pinned muscle is wasted in a patient with tingling in the thumb, index and middle fingers. Name the site of nerve compression. | carpal tunnel / wrist / flexor retinaculum | The carpal tunnel. | The recurrent branch of the median nerve supplies the thenar muscles after passing through the tunnel.
a-113-8 | N | median | The recurrent branch of the median nerve (C8–T1). | Test it by asking the patient to lift the thumb straight up off the palm.
+ mu: Abductor digiti minimi of hand | Abductor digiti minimi | m-abductor-digiti-minimi-hand
a-113-10 | N | ulnar | The deep branch of the ulnar nerve (C8–T1). | The ulnar nerve supplies all the hypothenar muscles.
+ mu: Lumbrical muscles of hand | Lumbricals | m-lumbricals-hand
a-113-8 | Name the combined movement that the pinned muscles produce at the finger joints. | flex + extend / extens / straight | Flexion at the metacarpophalangeal joints with extension at the interphalangeal joints. | Losing it gives the opposite posture: a claw.
a-113-9 | Name the nerve that supplies the lateral two of the pinned muscles. | median | The median nerve. | The medial two are supplied by the deep branch of the ulnar nerve.

= hand-deep | Palm, deep structures | upper | 0 0 | fn .05 fv .05
whole: sk: @arm
frame: mu: Transverse head of adductor pollicis, Palmar interossei muscles; sk: Pisiform bone, First metacarpal bone
show: sk: Ulna, Radius, @hand; mu: Transverse head of adductor pollicis, Oblique head of adductor pollicis, Opponens digiti minimi muscle of hand, Palmar interossei muscles, Dorsal interossei muscles of hand; ne: Deep branch of ulnar nerve, Ulnar nerve; va: Deep palmar arch, Radial artery, Ulnar artery
+ mu: Transverse head of adductor pollicis | Adductor pollicis | m-adductor-pollicis
y2-220-31 | A patient grips paper between thumb and index finger, and the tip of the thumb bends. Name the sign, and the nerve to the pinned muscle. | froment + ulnar | Froment's sign; the ulnar nerve (deep branch). | Flexor pollicis longus (median nerve) makes up for the weak adductor.
+ mu: Palmar interossei muscles | Palmar interossei | m-palmar-interossei
a-113-8 | Name the movement of the fingers produced by the pinned muscles, and their nerve. | adduct + ulnar | Adduction (towards the middle finger); the deep branch of the ulnar nerve. | PAD and DAB: Palmar ADduct, Dorsal ABduct.
+ va: Deep palmar arch | Deep palmar arch | a-deep-palmar-arch | .5 .8
a-113-16 | Which artery makes the largest contribution to the pinned vessel? | radial | The radial artery. | It is completed by the deep branch of the ulnar artery, and gives the palmar metacarpal arteries.
+ ne: Deep branch of ulnar nerve | Deep branch of the ulnar nerve | n-ulnar-nerve
y2-220-31 | Name the hand deformity that results when the pinned nerve is damaged. | claw | Claw hand (ring and little fingers). | The interossei and medial lumbricals are lost, but there is no numbness, because this branch is purely motor.

= hand-back | Back of the hand and wrist | upper | 170 5 | fn .05 fv .06
whole: sk: @arm
frame: mu: Dorsal interossei muscles of hand; sk: Scaphoid bone, Pisiform bone
show: sk: Ulna, Radius, @hand; mu: Dorsal interossei muscles of hand, Extensor pollicis longus, Extensor pollicis brevis, Abductor pollicis longus, Extensor carpi radialis longus, Extensor carpi radialis brevis; ne: Superficial branch of radial nerve, Dorsal digital branches of radial nerve, Dorsal branch of ulnar nerve; va: Radial artery, Dorsal carpal anastomosis
+ mu: Dorsal interossei muscles of hand | Dorsal interossei | m-dorsal-interossei-hand
a-113-11 | Name the movement of the fingers produced by the pinned muscles, and their nerve. | abduct + ulnar | Abduction (away from the middle finger); the deep branch of the ulnar nerve. | Wasting shows first as a hollow between the thumb and index finger.
+ va: Radial artery | Radial artery in the anatomical snuffbox | a-radial-artery
a-113-17 | The pinned vessel crosses the floor of the anatomical snuffbox. Name the carpal bone beneath it that breaks most often. | scaphoid | The scaphoid. | Tenderness here after a fall on an outstretched hand is treated as a scaphoid fracture until shown otherwise.
+ ne: Superficial branch of radial nerve | Superficial branch of the radial nerve | n-radial-nerve
a-113-12 | Name the area of skin supplied by the pinned nerve. | dorsum / dorsal / back + hand / thumb / web | The back of the lateral hand and the lateral three and a half digits, up to the nail beds. | It can be hurt by a tight cast, handcuffs or a cannula near the wrist.

= carpals | Carpal bones, from the front | upper | 0 0 |
whole: sk: @arm
frame: sk: /^(Capitate|Hamate|Lunate|Pisiform|Scaphoid|Trapezium|Trapezoid|Triquetrum) bone\.l$/
show: sk: Ulna, Radius, @hand
+ sk: Scaphoid bone | Scaphoid
a-113-14 | The pinned bone is fractured across its waist. Which part may lose its blood supply? | proximal | The proximal pole. | Branches of the radial artery enter at the distal end and run backwards, so the proximal pole is at risk of avascular necrosis.
a-113-14 | Where would you press to find tenderness from a fracture of the pinned bone? | snuff | The anatomical snuffbox. | Early X-rays can look normal, so the wrist is immobilised and imaged again.
+ sk: Lunate bone | Lunate
a-113-14 | The pinned bone dislocates forwards. Which nerve does it press on? | median | The median nerve, in the carpal tunnel. | The lunate is the carpal bone that dislocates most often.
+ sk: Pisiform bone | Pisiform
a-113-15 | Name the muscle whose tendon contains the pinned bone. | flexor carpi ulnaris / fcu | Flexor carpi ulnaris. | It is a sesamoid bone, and sits in front of the triquetrum.
+ sk: Hamate bone | Hamate
a-113-14 | Fracture of the hook of the pinned bone can damage which nerve? | ulnar | The ulnar nerve (deep branch), in Guyon's canal. | The hook fractures when a bat or club handle hits the palm.
+ sk: Trapezium bone | Trapezium
a-113-7 | Name the type of synovial joint between the pinned bone and the first metacarpal. | saddle / sellar | A saddle joint. | It allows opposition of the thumb, and is a common site of osteoarthritis.

= humerus-back | Humerus and elbow, from behind | upper | 180 0 | w 480 h 800
whole: sk: @arm
frame: sk: Humerus
show: sk: Humerus, Scapula, Ulna, Radius
+ lb: Radial groove | Radial (spiral) groove
a-107-7 | Name the nerve and the artery that lie in the pinned groove. | radial + profunda / deep brachial / deep artery | The radial nerve and the profunda brachii artery. | A fracture of the shaft here can cause wrist drop.
+ lb: Surgical neck of humerus | Surgical neck of the humerus | | -16 6
a-107-7 | Name the nerve most at risk when the bone breaks at the pinned point. | axillary | The axillary nerve. | The posterior circumflex humeral artery runs with it.
+ lb: Medial epicondyle of humerus | Medial epicondyle | | -8 0
y2-220-33 | Name the nerve that passes behind the pinned landmark. | ulnar | The ulnar nerve. | It is just under the skin here (the funny bone), and can be stretched in the cubital tunnel.
y2-220-20 | Name the group of muscles that arises from the pinned landmark. | flexor | The superficial flexors of the forearm (the common flexor origin). | Overuse causes medial epicondylitis (golfer's elbow).
+ lb: Olecranon | Olecranon
y2-220-30 | Name the muscle that inserts on the pinned landmark, and its nerve. | triceps + radial | Triceps brachii; the radial nerve. | A displaced fracture is pulled upwards by triceps, so active elbow extension is lost.
+ lb: Greater tubercle | Greater tubercle of the humerus | | 8 12
a-107-7 | Name the three muscles that insert on the pinned landmark. | supraspinatus + infraspinatus + teres minor | Supraspinatus, infraspinatus and teres minor. | Subscapularis, the fourth cuff muscle, inserts on the lesser tubercle.

= shoulder-ligaments | Shoulder joint and its ligaments, from the front | upper | 20 5 | pad .08
whole: sk: @arm
frame: jo: Articular capsule of glenohumeral joint, Costoclavicular ligament, Coraco-acromial ligament, Acromioclavicular ligament
show: sk: Scapula, Humerus, Clavicle, First rib, Second rib, Manubrium of sternum, Costal cartilage of first rib; jo: Conoid ligament, Trapezoid ligament, Coraco-acromial ligament, Coracohumeral ligament, Acromioclavicular ligament, Articular capsule of glenohumeral joint, Costoclavicular ligament, Anterior sternoclavicular ligament, Superior transverse scapular ligament, Interclavicular ligament
+ jo: Trapezoid ligament | Coracoclavicular ligament (trapezoid part)
a-107-4 | The pinned ligament is the main stabiliser of which joint? | acromioclavicular / ac joint / acj / ac | The acromioclavicular joint. | If it tears, the arm drops and the outer end of the clavicle stands up as a step.
+ jo: Coraco-acromial ligament | Coraco-acromial ligament
a-107-8 | In which direction does the pinned ligament stop the head of the humerus moving? | up / superior / upwards / superiorly | Upwards. | With the acromion and coracoid it forms an arch over the supraspinatus tendon.
+ jo: Articular capsule of glenohumeral joint | Capsule of the glenohumeral joint
a-107-9 | Where is the pinned structure weakest? | inferior / below / bottom / underneath / inferiorly | Inferiorly. | The rotator cuff covers the other sides. The head usually leaves inferiorly, then lies in front, below the coracoid.
a-107-9 | Name the position of the arm in which the joint enclosed by the pinned structure usually dislocates. | abduct + ~latrot | Abduction and lateral rotation. | The lower, unsupported part of the capsule is stretched in this position.
+ jo: Costoclavicular ligament | Costoclavicular ligament
a-107-3 | Name the type of tissue that covers the bone ends in the joint next to the pinned ligament. | fibrocartilage / fibrous cartilage | Fibrocartilage. | The sternoclavicular joint is an atypical synovial joint: fibrocartilage, not hyaline, with a disc inside.

= elbow-ligaments | Elbow, from the medial side and front | upper | -40 0 |
whole: sk: @arm
frame: jo: Articular capsule of elbow joint, Annular ligament of radius, Oblique cord
show: sk: Humerus, Ulna, Radius; jo: Annular ligament of radius, Ulnar collateral ligament, Radial collateral ligament, Oblique cord, Interosseous membrane of forearm, Quadrate ligament
+ jo: Annular ligament of radius | Annular ligament of the radius
y2-220-32 | A toddler is pulled up by one hand and will not use the arm. What has slipped out of the pinned ligament? | radius / radial head / head of | The head of the radius. | This is a pulled elbow. The ligament is loose and funnel-shaped in small children.
y2-220-34 | Name the movement that takes place at the joint held together by the pinned ligament. | pronat / supinat / rotat | Pronation and supination. | The head of the radius spins inside the ring at the proximal radio-ulnar joint.
+ jo: Ulnar collateral ligament | Ulnar collateral ligament
y2-220-32 | Name the nerve that runs across the pinned ligament. | ulnar | The ulnar nerve. | The ligament resists a valgus force, and is the one injured in throwing sports.

# ---------------------------------------------------------------- LOWER LIMB
= thigh-front | Hip and thigh, from the front | lower | 0 0 | w 640 h 800
whole: sk: @leg
frame: sk: Femur; mu: Tensor fasciae latae
show: sk: @pelvis, Femur, Patella, Tibia, Fibula, @lspine; mu: Iliacus muscle, Psoas major, Rectus femoris muscle, Vastus lateralis muscle, Vastus medialis muscle, Sartorius muscle, Tensor fasciae latae, Adductor longus, Pectineus muscle, Gracilis muscle, Adductor magnus, Adductor brevis
+ mu: Rectus femoris muscle | Rectus femoris | m-rectus-femoris
a-125-2 | Name the two joints the pinned muscle acts on, and the movement at each. | hip + flex + knee + extend / extens / straight | Flexion of the hip and extension of the knee. | It is the only part of quadriceps that crosses the hip.
a-109-9 | Tapping the tendon shared by the pinned muscle tests which spinal roots? | 3 / 4 | L3 and L4. | The knee jerk. The nerve is the femoral nerve.
+ mu: Sartorius muscle | Sartorius | m-sartorius
a-125-2 | N | femoral | The femoral nerve (L2–L3). | It flexes, abducts and laterally rotates the hip and flexes the knee: the cross-legged position.
y2-210-61 | Which border of the femoral triangle does the pinned muscle form? | lateral | The lateral border. | Adductor longus forms the medial border and the inguinal ligament the base.
+ mu: Tensor fasciae latae | Tensor fasciae latae | m-tensor-fasciae-latae
a-125-2 | N | superior gluteal | The superior gluteal nerve (L4–S1). | It shares the nerve with gluteus medius and minimus. It pulls on the iliotibial tract to steady the knee.
+ mu: Adductor longus | Adductor longus | m-adductor-longus
a-125-7 | N | obturator | The obturator nerve (L2–L4). | The obturator nerve supplies the whole medial compartment except pectineus and the hamstring part of adductor magnus.
+ mu: Iliacus muscle | Iliacus | m-iliacus
a-125-2 | Name the bony point on which the pinned muscle inserts with psoas major. | lesser trochanter | The lesser trochanter of the femur. | Together they are the strongest flexor of the hip.
a-125-2 | N | femoral | The femoral nerve (L2–L3). | Psoas major has its own supply, from the anterior rami of L1–L3.
+ mu: Gracilis muscle | Gracilis | m-gracilis
a-125-2 | Name the pinned muscle's action on the hip and the nerve that supplies it. | adduct + obturator | Adduction; obturator nerve. | It is the only adductor that also crosses the knee, where it joins sartorius and semitendinosus at the pes anserinus.
+ mu: Vastus medialis muscle | Vastus medialis | m-vastus-medialis
a-115-3 | The lowest fibres of the pinned muscle stop the patella slipping in which direction? | lateral / outward / laterally | Laterally. | The pull of quadriceps is slightly outward, so weakness here lets the patella dislocate laterally.

= femoral-triangle | Front of the thigh, vessels and nerves | lower | 5 0 | fn .08 fv .04 pad .02
whole: sk: @leg
frame: mu: Inguinal ligament, Pectineus muscle; va: Lateral circumflex femoral artery; sk: Hip bone
show: sk: @pelvis, Femur, Vertebra L5, Vertebra L4; mu: Iliacus muscle, Psoas major, Pectineus muscle, Adductor longus, Inguinal ligament, Adductor magnus; ne: Femoral nerve, Obturator nerve, Lateral femoral cutaneous nerve, Saphenous nerve, Anterior branch of obturator nerve; va: External iliac artery, Common iliac artery, Femoral artery, Deep femoral artery, Medial circumflex femoral artery, Lateral circumflex femoral artery, Femoral vein, External iliac vein, Great saphenous vein, Perforating femoral arteries, Inferior epigastric artery
+ ne: Femoral nerve | Femoral nerve | n-femoral-nerve | .7 .25
a-125-8 | The pinned nerve is cut. Name the movement of the knee that is lost and the reflex that disappears. | extend / extens / straight + knee / patella | Extension of the knee; the knee jerk (L3–L4). | Sensation goes from the front of the thigh and, through the saphenous nerve, the medial leg.
y2-210-61 | Does the pinned nerve lie inside or outside the femoral sheath? | outside / out side / not in / not inside | Outside it, lateral to the femoral artery. | From lateral to medial: Nerve, Artery, Vein, Empty space (canal), Lymph node.
+ va: Femoral artery | Femoral artery | a-femoral-artery | .6 .3
y2-210-64 | Where would you feel the pulse of the pinned vessel? | mid inguinal / midinguinal / symphysis | At the mid-inguinal point, halfway between the anterior superior iliac spine and the pubic symphysis. | It is the usual route for angiography.
y2-210-62 | Name the opening through which the pinned vessel leaves the thigh, and what it becomes. | hiatus / adductor + popliteal | The adductor hiatus; the popliteal artery. | It is the continuation of the external iliac artery at the inguinal ligament.
+ va: Deep femoral artery | Profunda femoris artery | a-profunda-femoris-artery | .7 .5
y2-210-62 | Name the group of branches of the pinned artery that supplies the back of the thigh. | perforat | The perforating arteries. | They pierce adductor magnus to reach the hamstrings.
+ va: Great saphenous vein | Great saphenous vein | | .5 .5
a-125-4 | Name the bony landmark at the ankle where the pinned vessel can be found for an emergency cut-down. | medial malleolus | Just in front of the medial malleolus. | The saphenous nerve runs beside it and can be damaged.
y2-210-58 | Into which vein does the pinned vessel drain? | femoral | The femoral vein, at the saphenofemoral junction. | Faulty valves at this junction cause varicose veins of the medial thigh and leg.
+ ne: Lateral femoral cutaneous nerve | Lateral cutaneous nerve of the thigh | n-lateral-cutaneous-nerve-of-the-thigh
a-125-9 | The pinned nerve is trapped under the inguinal ligament. Name the condition, or the area that burns or tingles. | meralgia / lateral thigh / outer thigh / outer side of the thigh / lateral side of the thigh / side of the thigh / outside of the thigh | Meralgia paraesthetica: the outer side of the thigh. | It is purely sensory (L2–L3). Tight belts, obesity and pregnancy are common causes.

= gluteal | Gluteal region, from behind, gluteus maximus removed | lower | 180 0 | fn .1 fv .05
whole: sk: @leg
frame: sk: Hip bone; mu: Quadratus femoris muscle, Gluteus medius muscle; jo: Sacrotuberous ligament
show: sk: @pelvis, Femur, Vertebra L5; mu: Gluteus medius muscle, Piriformis muscle, Superior gemellus muscle, Inferior gemellus muscle, Obturator internus, Quadratus femoris muscle, Adductor magnus, Long head of biceps femoris, Semitendinosus muscle; ne: Sciatic nerve, Superior gluteal nerve, Posterior femoral cutaneous nerve; va: Superior gluteal artery, Inferior gluteal artery, Internal pudendal artery; jo: Sacrospinous ligament, Sacrotuberous ligament
+ mu: Gluteus medius muscle | Gluteus medius | m-gluteus-medius
a-125-8 | The nerve to the pinned muscle is damaged on the left. When the patient stands on the left leg, which side of the pelvis drops? | right / opposite / other / contralateral / unsupported | The right side (the unsupported side). | This is a positive Trendelenburg sign: the superior gluteal nerve supplies the abductors that hold the pelvis level.
a-125-2 | Name the main action of the pinned muscle on the hip, and its nerve. | abduct + superior gluteal | Abduction; superior gluteal nerve (L4–S1). | Its front fibres also rotate the thigh medially.
+ mu: Piriformis muscle | Piriformis | m-piriformis
a-125-5 | Name the foramen through which the pinned muscle leaves the pelvis. | greater sciatic | The greater sciatic foramen. | It is the landmark of the region: superior gluteal vessels and nerve pass above it, and everything else below.
a-125-2 | X | ~latrot / abduct | Lateral rotation of the hip (abduction when the hip is bent). | It is supplied by the nerve to piriformis (S1–S2).
+ ne: Sciatic nerve | Sciatic nerve | n-sciatic-nerve | .5 .4
a-125-5 | In which quadrant of the buttock should an injection go to avoid the pinned structure? | upper outer / superolateral / upper lateral / superior lateral / outer upper | The upper outer quadrant. | The nerve runs through the lower medial part, midway between the ischial tuberosity and the greater trochanter.
a-125-7 | Name the roots of the pinned nerve and its two terminal branches. | 4 + 3 + tibial + fibular / peroneal | L4–S3; the tibial and common fibular (peroneal) nerves. | They usually separate just above the popliteal fossa.
+ mu: Quadratus femoris muscle | Quadratus femoris | m-quadratus-femoris
a-125-2 | X | ~latrot | Lateral rotation of the hip. | The short lateral rotators also hold the femoral head in the socket.
+ jo: Sacrotuberous ligament | Sacrotuberous ligament
y2-212-33 | The pinned ligament and the sacrospinous ligament turn the sciatic notches into foramina. Name a nerve that passes out through one and back in through the other. | pudendal | The pudendal nerve. | It leaves by the greater sciatic foramen and re-enters by the lesser, to reach the perineum.
y2-212-33 | Name the tilting movement of the sacrum that the pinned ligament resists. | nutation / forward / anterior / upward | Forward tilt of the upper sacrum (nutation). | Body weight pushes the top of the sacrum forwards, and the ligament holds its lower end down.

= gluteal-deep | Gluteal region, from behind, gluteus maximus and medius removed | lower | 175 0 | fn .1 fv .05
whole: sk: @leg
frame: sk: Hip bone, Sacrum; mu: Quadratus femoris muscle
show: sk: @pelvis, Femur, Vertebra L5; mu: Gluteus minimus muscle, Piriformis muscle, Superior gemellus muscle, Inferior gemellus muscle, Obturator internus, Quadratus femoris muscle, Adductor magnus, Tensor fasciae latae; ne: Sciatic nerve, Superior gluteal nerve; va: Superior gluteal artery, Inferior gluteal artery; jo: Sacrospinous ligament, Sacrotuberous ligament
+ mu: Gluteus minimus muscle | Gluteus minimus | m-gluteus-minimus
a-125-2 | Name two actions of the pinned muscle on the hip. | abduct + ~medrot | Abduction and medial rotation. | It lies under gluteus medius and shares its nerve, the superior gluteal.
+ ne: Superior gluteal nerve | Superior gluteal nerve | n-superior-gluteal-nerve
a-125-6 | Name the three muscles supplied by the pinned nerve. | medius + minimus + tensor / tfl | Gluteus medius, gluteus minimus and tensor fasciae latae. | It is the only nerve to leave the pelvis above piriformis.
+ mu: Obturator internus | Obturator internus | m-obturator-internus | .45 .15
a-125-2 | Name the foramen through which the tendon of the pinned muscle leaves the pelvis. | lesser sciatic | The lesser sciatic foramen. | It turns round the ischium, joins the two gemelli and rotates the thigh laterally.
+ va: Superior gluteal artery | Superior gluteal artery | a-superior-gluteal-artery
y2-210-62 | Name the vessel that gives rise to the pinned artery. | internal iliac | The internal iliac artery (posterior division). | It leaves the pelvis above piriformis and joins the anastomoses round the hip.

= hip-back-vessels | Hip and femur, from behind, muscles removed | lower | 175 0 | fv .06
whole: sk: @leg
frame: va: Medial circumflex femoral artery, Lateral circumflex femoral artery; sk: Hip bone
show: sk: @pelvis, Femur; va: Femoral artery, External iliac artery, Deep femoral artery, Medial circumflex femoral artery, Lateral circumflex femoral artery, Perforating femoral arteries
+ va: Medial circumflex femoral artery | Medial circumflex femoral artery | a-medial-circumflex-femoral-artery | .5 .5
y2-210-51 | The pinned vessel is torn in a fracture of the femoral neck. What happens to the head of the femur? | avascular / necro / avn / die / ischaem / infarct | Avascular necrosis. | It gives most of the retinacular vessels that run up the neck inside the capsule.

= gluteal-superficial | Buttock and thigh, from behind | lower | 180 0 | w 640 h 800
whole: sk: @leg
frame: mu: Gluteus maximus muscle; sk: Femur
show: sk: @pelvis, Femur, Tibia, Fibula, Vertebra L5, Vertebra L4; mu: Gluteus maximus muscle, Gluteus medius muscle, Long head of biceps femoris, Short head of biceps femoris, Semitendinosus muscle, Semimembranosus muscle, Adductor magnus, Gracilis muscle, Vastus lateralis muscle, Iliotibial tract
+ mu: Gluteus maximus muscle | Gluteus maximus | m-gluteus-maximus
a-125-2 | N | inferior gluteal | The inferior gluteal nerve (L5–S2). | It leaves the pelvis below piriformis.
a-125-2 | Name an everyday movement that becomes difficult if the pinned muscle is paralysed. | stair / climb / stand / rising / chair / sit | Climbing stairs or standing up from a chair. | It extends the bent hip with force, and is little used in walking on the flat.
+ mu: Long head of biceps femoris | Biceps femoris (long head) | m-biceps-femoris
a-115-6 | Name the bone and the part on which the pinned muscle inserts. | fibula + head | The head of the fibula. | The common fibular nerve runs along its tendon.
a-115-6 | N | tibial / sciatic | The tibial part of the sciatic nerve (the short head is supplied by the common fibular part). | It flexes the knee, extends the hip and rotates the bent leg laterally.
+ mu: Semitendinosus muscle | Semitendinosus | m-semitendinosus
a-115-6 | Name the pinned muscle's action at the hip and at the knee. | extend / extens + flex | Extension of the hip and flexion of the knee. | Its tendon is often used to rebuild the anterior cruciate ligament.
+ mu: Semimembranosus muscle | Semimembranosus | m-semimembranosus
a-115-9 | Which border of the popliteal fossa does the pinned muscle form? | medial / superomedial / upper medial | The upper medial border (with semitendinosus). | Biceps femoris forms the upper lateral border and the two heads of gastrocnemius the lower ones.
+ mu: Iliotibial tract | Iliotibial tract
y2-210-52 | Name the two muscles that insert into the pinned structure. | gluteus maximus + tensor / tfl | Gluteus maximus and tensor fasciae latae. | It is the thickened lateral part of the fascia lata and ends on the lateral condyle of the tibia.

= popliteal | Back of the knee | lower | 180 0 | fn .1 fv .02
whole: sk: @leg
frame: mu: Popliteus muscle; sk: Patella; va: Superior medial genicular artery
show: sk: Femur, Tibia, Fibula, Patella; mu: Popliteus muscle, Soleus muscle, Semimembranosus muscle, Long head of biceps femoris, Short head of biceps femoris; ne: Tibial nerve, Common fibular nerve, Sciatic nerve; va: Popliteal artery, Popliteal vein, Superior medial genicular artery, Superior lateral genicular artery, Inferior medial genicular artery, Inferior lateral genicular artery
+ ne: Tibial nerve | Tibial nerve | n-tibial-nerve
a-125-8 | The pinned nerve is cut at the pin. Name the movement of the ankle that is lost. | plantar | Plantarflexion (the patient cannot stand on tiptoe). | Inversion is weak, and sensation is lost on the sole. | was: The pinned nerve is cut here. Name the movement of the ankle that is lost.
+ ne: Common fibular nerve | Common fibular nerve | n-common-fibular-nerve
a-125-8 | Name the sign seen when the pinned nerve is injured, and the bony point where this usually happens. | foot drop / footdrop / drop foot / dropped foot + fibula | Foot drop; the neck of the fibula. | Dorsiflexion and eversion are lost, so the patient lifts the knee high when walking.
+ va: Popliteal artery | Popliteal artery | a-popliteal-artery
y2-210-62 | Name the two terminal branches of the pinned vessel. | anterior + posterior / tibioperoneal | The anterior and posterior tibial arteries. | It divides at the lower border of popliteus.
a-115-9 | The pinned vessel is the deepest structure in the fossa. Name the injury of the knee most likely to tear it. | dislocat / supracondylar / posterior cruciate | Dislocation of the knee (or a supracondylar fracture of the femur). | It is tied down close to the joint capsule, so always check the foot pulses.
+ mu: Popliteus muscle | Popliteus | m-popliteus
a-115-7 | Name the action of the pinned muscle at the start of bending the straight knee. | unlock / rotat | It unlocks the knee, by rotating the femur laterally on the fixed tibia. | The tibial nerve supplies it.

= leg-front | Leg, from the front and side | lower | 35 0 | w 560 h 800 fn .08 fv .05
whole: sk: @leg
frame: sk: Tibia; mu: Tibialis anterior muscle
show: sk: Femur, Patella, Tibia, Fibula, @foot; mu: Tibialis anterior muscle, Extensor digitorum longus, Extensor hallucis longus, Fibularis longus muscle, Fibularis brevis muscle, Fibularis tertius muscle, Lateral head of gastrocnemius, Soleus muscle, Tendon of extensor digitorum longus
+ mu: Tibialis anterior muscle | Tibialis anterior | m-tibialis-anterior
y2-211-14 | Name the two movements the pinned muscle produces at the foot. | dorsiflex + inver | Dorsiflexion and inversion. | Dorsiflexion tests L4–L5. If it is weak, the foot slaps down or drops.
y2-211-14 | Name the nerve and the artery of the pinned muscle. | deep fibular / deep peroneal + anterior tibial | The deep fibular (peroneal) nerve and the anterior tibial artery. | They serve the whole anterior compartment.
+ mu: Extensor digitorum longus | Extensor digitorum longus | m-extensor-digitorum-longus | .3 .45
y2-211-12 | Pressure rises in the compartment that holds the pinned muscle. Where would the skin go numb first? | first web / first toe / 1st web / web space / first and second / big toe and second | The first web space of the foot. | The deep fibular nerve runs in the anterior compartment and supplies only that patch of skin.
+ mu: Fibularis longus muscle | Fibularis longus | m-fibularis-longus
y2-211-17 | N | superficial fibular / superficial peroneal | The superficial fibular (peroneal) nerve (L5–S2). | It supplies the lateral compartment, then the skin of the dorsum of the foot.
y2-211-16 | Name the arch of the foot that the tendon of the pinned muscle helps to hold up as it crosses the sole. | transverse / lateral | The transverse arch (and the lateral longitudinal arch). | The tendon runs under the cuboid to the medial cuneiform and first metatarsal.
+ mu: Extensor hallucis longus | Extensor hallucis longus | m-extensor-hallucis-longus
a-125-10 | Weakness of the pinned muscle after a disc prolapse points to which nerve root? | l5 / 5 | L5. | Lifting the big toe is the best single test of L5.

= calf | Calf, from behind | lower | 180 0 | w 560 h 800
whole: sk: @leg
frame: sk: Tibia; mu: Calcaneal tendon, Medial head of gastrocnemius
show: sk: Femur, Tibia, Fibula, @foot; mu: Medial head of gastrocnemius, Lateral head of gastrocnemius, Soleus muscle, Calcaneal tendon, Plantaris muscle, Fibularis longus muscle, Fibularis brevis muscle, Flexor digitorum longus, Flexor hallucis longus, Tibialis posterior muscle
+ mu: Medial head of gastrocnemius | Gastrocnemius | m-gastrocnemius
y2-211-10 | N | tibial | The tibial nerve (S1–S2). | It supplies every muscle in the back of the leg.
y2-211-10 | Name the pinned muscle's action at the ankle and at the knee. | plantar + flex | Plantarflexion of the ankle and flexion of the knee. | Soleus acts only on the ankle, so it is tested with the knee bent.
+ mu: Soleus muscle | Soleus | m-soleus
y2-210-60 | The pinned muscle is called the peripheral heart. Explain why. | vein / venous / pump | Its contractions squeeze the deep veins and pump blood back to the heart. | Stasis in its large venous sinuses is where many deep vein thromboses start.
+ mu: Calcaneal tendon | Calcaneal (Achilles) tendon
a-109-9 | Name the spinal root tested by tapping the pinned structure. | s1 / 1 / s2 | S1 (S1–S2). | The ankle jerk is often lost in an L5/S1 disc prolapse.
y2-211-10 | You squeeze the calf and the foot does not move. What has happened to the pinned structure? | rupture / torn / tear / snapped | It has ruptured (a positive Simmonds' or Thompson test). | Patients describe being kicked in the back of the leg.

= calf-deep | Leg, deep structures, from behind | lower | 180 0 | w 560 h 800 fn .1 fv .05
whole: sk: @leg
frame: sk: Tibia, Talus
show: sk: Femur, Tibia, Fibula, @foot; jo: Interosseous membrane of leg; mu: Popliteus muscle, Flexor digitorum longus, Flexor hallucis longus, Tibialis posterior muscle; ne: Tibial nerve, Common fibular nerve; va: Posterior tibial artery, Fibular artery, Popliteal artery, Anterior tibial artery
+ mu: Tibialis posterior muscle | Tibialis posterior | m-tibialis-posterior
y2-211-16 | The tendon of the pinned muscle fails in middle age. What happens to the shape of the foot? | flat / arch / planus / collapse | The medial longitudinal arch collapses (flat foot). | It is the main muscle that holds up the arch, and it inserts chiefly on the navicular.
y2-211-17 | Name the movement at the subtalar joint produced by the pinned muscle. | inver | Inversion. | It also plantarflexes. Tibialis anterior is the other main invertor.
+ mu: Flexor hallucis longus | Flexor hallucis longus | m-flexor-hallucis-longus
y2-211-10 | Name the action of the pinned muscle that matters most when pushing off in walking. | flex + toe / hallux | Flexion of the big toe. | It is supplied by the tibial nerve, and its tendon grooves the talus.
+ mu: Flexor digitorum longus | Flexor digitorum longus | m-flexor-digitorum-longus
y2-211-15 | Name the bony landmark behind which the tendon of the pinned muscle passes. | medial malleolus | The medial malleolus. | Order from front to back: Tibialis posterior, flexor Digitorum longus, Artery, Nerve, flexor Hallucis longus.
+ va: Posterior tibial artery | Posterior tibial artery | a-posterior-tibial-artery | .3 .15
y2-210-64 | Where would you feel the pulse of the pinned vessel? | medial malleolus | Behind the medial malleolus. | It ends by dividing into the medial and lateral plantar arteries.
+ va: Fibular artery | Fibular artery | a-fibular-artery | .5 .5
y2-210-62 | Name the vessel that gives rise to the pinned artery. | posterior tibial | The posterior tibial artery. | It supplies the lateral compartment by perforating branches, because no main artery runs in that compartment.

= sole-1 | Sole of the foot, first layer | lower | 180 -90 | w 640 h 800
frame: sk: @foot
show: sk: Tibia, Fibula, @foot; mu: Abductor hallucis, Flexor digitorum brevis, Abductor digiti minimi of foot, Flexor digitorum longus, Flexor hallucis longus, Lumbrical muscles of foot, Quadratus plantae muscle, Medial head of flexor hallucis brevis, Lateral head of flexor hallucis brevis, Flexor digiti minimi of foot
+ mu: Abductor hallucis | Abductor hallucis | m-abductor-hallucis
y2-211-21 | N | medial plantar | The medial plantar nerve (S1–S2). | It supplies four muscles, the LAFF muscles: first Lumbrical, Abductor hallucis, Flexor digitorum brevis, Flexor hallucis brevis.
+ mu: Flexor digitorum brevis | Flexor digitorum brevis | m-flexor-digitorum-brevis
y2-211-18 | Name the nerve that supplies the pinned muscle, and the hand muscle it resembles. | medial plantar + superficialis / fds | The medial plantar nerve; flexor digitorum superficialis. | Its tendons split to let flexor digitorum longus through, as in the fingers.
+ mu: Abductor digiti minimi of foot | Abductor digiti minimi | m-abductor-digiti-minimi-foot
y2-211-19 | N | lateral plantar | The lateral plantar nerve (S1–S3). | It supplies every muscle of the sole that the medial plantar nerve does not.

= sole-2 | Sole of the foot, deep layers | lower | 180 -90 | w 640 h 800 fn .07 fv .05
frame: sk: @foot
show: sk: Tibia, Fibula, @foot; mu: Quadratus plantae muscle, Flexor digitorum longus, Flexor hallucis longus, Medial head of flexor hallucis brevis, Lateral head of flexor hallucis brevis, Oblique head of adductor hallucis, Transverse head of adductor hallucis, Plantar interossei muscles, Dorsal interossei muscles of foot, Lumbrical muscles of foot
+ mu: Quadratus plantae muscle | Quadratus plantae | m-quadratus-plantae
y2-211-21 | Name the tendon that the pinned muscle inserts into, and what it does to the pull of that tendon. | flexor digitorum longus / fdl + straight / line / correct / align | Flexor digitorum longus; it straightens the oblique pull of the tendons. | It is supplied by the lateral plantar nerve.

= sole-3 | Sole of the foot, deepest layers with vessels and nerves | lower | 180 -90 | w 640 h 800 fn .06 fv .06
frame: sk: @foot
show: sk: Tibia, Fibula, @foot; mu: Medial head of flexor hallucis brevis, Lateral head of flexor hallucis brevis, Oblique head of adductor hallucis, Transverse head of adductor hallucis, Plantar interossei muscles, Dorsal interossei muscles of foot; ne: Medial plantar nerve, Lateral plantar nerve, Tibial nerve; va: Medial plantar artery, Lateral plantar artery, Plantar arch, Posterior tibial artery
+ va: Lateral plantar artery | Lateral plantar artery | a-lateral-plantar-artery | .3 .45
y2-211-19 | Name the arch that the pinned vessel forms in the sole, and the artery it joins. | plantar + dorsalis pedis / deep plantar | The (deep) plantar arch; it joins the dorsalis pedis (deep plantar) artery. | It is the larger terminal branch of the posterior tibial artery.
+ ne: Medial plantar nerve | Medial plantar nerve | n-medial-plantar-nerve
y2-211-18 | Name the area of skin supplied by the pinned nerve. | medial + sole / three / 3 / medial | The medial sole and the plantar surface of the medial three and a half toes. | It matches the median nerve in the hand.
+ mu: Transverse head of adductor hallucis | Adductor hallucis (transverse head) | m-adductor-hallucis
y2-211-16 | Name the arch of the foot that the pinned muscle supports, and its nerve. | transverse + lateral plantar | The transverse arch; the lateral plantar nerve. | It pulls the big toe towards the second toe.

= foot-dorsum | Top of the foot and ankle | lower | 10 55 | fn .07 fv .06
whole: sk: @leg
frame: sk: @foot
show: sk: Tibia, Fibula, @foot; mu: Tibialis anterior muscle, Extensor hallucis longus, Extensor digitorum longus, Tendon of extensor digitorum longus, Extensor digitorum brevis, Extensor hallucis brevis, Dorsal interossei muscles of foot; va: Dorsalis pedis artery, Anterior tibial artery, Arcuate artery
+ va: Dorsalis pedis artery | Dorsalis pedis artery | a-dorsalis-pedis-artery
y2-210-64 | Name the tendon just medial to the pinned vessel that you use to find its pulse. | hallucis longus / ehl | Extensor hallucis longus. | Absent foot pulses suggest peripheral arterial disease, but this one is missing in some healthy people.
y2-210-62 | Name the artery that continues as the pinned vessel at the ankle. | anterior tibial | The anterior tibial artery. | The name changes at the ankle joint line.
+ mu: Extensor digitorum brevis | Extensor digitorum brevis | m-extensor-digitorum-brevis
y2-211-14 | N | deep fibular / deep peroneal | The deep fibular (peroneal) nerve. | Extensor digitorum brevis and extensor hallucis brevis are the only muscles on the dorsum with their bellies in the foot.

= knee-front | Knee joint from the front, patella removed | lower | 0 0 |
whole: sk: @leg
frame: jo: Superficial part of tibial collateral ligament, Fibular collateral ligament, Anterior cruciate ligament
show: sk: Femur, Tibia, Fibula; jo: Anterior cruciate ligament, Posterior cruciate ligament, Medial meniscus, Lateral meniscus, Superficial part of tibial collateral ligament, Fibular collateral ligament, Transverse ligament of knee
+ jo: Superficial part of tibial collateral ligament | Tibial (medial) collateral ligament
a-115-8 | Name the direction of force on the knee that tears the pinned ligament. | valgus / lateral side / from the lateral / outside | A valgus force (a blow to the lateral side of the knee). | It resists abduction of the tibia.
a-115-8 | Name the two other structures classically injured with the pinned ligament. | meniscus + anterior cruciate / acl | The medial meniscus and the anterior cruciate ligament. | The deep part of the ligament is attached to the medial meniscus.
+ jo: Fibular collateral ligament | Fibular (lateral) collateral ligament
a-115-5 | Name the tendon that keeps the pinned ligament apart from the meniscus on its side. | popliteus / popliteal | The popliteus tendon. | The ligament is not attached to the meniscus, so the lateral meniscus moves more freely and is torn less often than the medial.
+ jo: Medial meniscus | Medial meniscus
a-115-8 | Give one reason why the pinned structure is torn more often than its partner on the other side. | attach / fixed / collateral / mobile / tether / less mov | It is fixed to the tibial (medial) collateral ligament, so it cannot slide out of the way. | A twisting force on the bent, weight-bearing knee traps it.
a-115-12 | Why does a tear in the inner part of the pinned structure heal badly? | avascular / blood / vascular | The inner part has no blood supply. | Only the outer third is vascular, so only outer tears are worth repairing.

= knee-back | Knee joint, from behind | lower | 180 0 |
whole: sk: @leg
frame: jo: Superficial part of tibial collateral ligament, Fibular collateral ligament, Posterior cruciate ligament
show: sk: Femur, Tibia, Fibula; jo: Anterior cruciate ligament, Posterior cruciate ligament, Medial meniscus, Lateral meniscus, Superficial part of tibial collateral ligament, Fibular collateral ligament, Posterior ligament of fibular head
+ jo: Posterior cruciate ligament | Posterior cruciate ligament
a-115-7 | Name the movement of the tibia on the femur that the pinned ligament prevents. | backward / posterior / back | Backward (posterior) movement of the tibia. | It is classically torn when the shin hits a dashboard. The posterior drawer test is positive.
+ jo: Anterior cruciate ligament | Anterior cruciate ligament
a-115-7 | Name a clinical test for the pinned ligament. | lachman / drawer / pivot | Lachman's test (or the anterior drawer or pivot shift test). | It stops the tibia sliding forwards. A tear causes a pop and rapid swelling with blood.

= hip-front | Hip joint, from the front | lower | 20 0 |
whole: sk: @leg
frame: jo: Descending part of iliofemoral ligament, Obturator membrane; sk: Hip bone
show: sk: @pelvis, Femur; jo: Descending part of iliofemoral ligament, Transverse part of iliofemoral ligament, Pubofemoral ligament, Articular capsule of hip joint, Obturator membrane, Pubic symphysis, Interpubic disc
+ jo: Descending part of iliofemoral ligament | Iliofemoral ligament
a-125-3 | Name the movement of the hip that the pinned ligament resists. | extend / extens | Extension (over-extension). | It is the strongest ligament in the body, and lets you stand with little muscle effort.
+ jo: Obturator membrane | Obturator membrane
a-125-6 | Name the nerve that leaves the pelvis through the gap above the pinned structure. | obturator | The obturator nerve (with the obturator vessels). | Obturator externus and internus arise from its two surfaces.

= femur-back | Hip and femur, from behind | lower | 180 0 | w 480 h 800 pad .08
whole: sk: @leg
frame: sk: Femur
show: sk: @pelvis, Femur, Tibia, Fibula
+ lb: Greater trochanter | Greater trochanter | | 12 6
y2-210-50 | Name a muscle that inserts on the pinned landmark and abducts the hip. | gluteus medius / gluteus minimus / medius / minimus | Gluteus medius or gluteus minimus. | Piriformis and the obturator internus group also insert here, and rotate the hip laterally.
+ lb: Lesser trochanter | Lesser trochanter
y2-210-50 | The pinned landmark is pulled off in a young athlete. Name the muscle responsible and its action. | psoas / iliopsoas / iliacus + flex | Iliopsoas; flexion of the hip. | An avulsion fracture. In an older adult, think of a metastasis.
+ lb: Neck of femur | Neck of the femur | | -22 -12
y2-210-51 | The bone is broken at the pinned point and displaced. Describe the position of the leg. | short + ~latrot | Shortened and laterally (externally) rotated. | The fracture is inside the capsule here, so the blood supply of the head is at risk.
+ lb: Linea aspera | Linea aspera
y2-210-50 | Name a muscle of the medial thigh that inserts along the pinned ridge. | adductor / longus / magnus / brevis | Adductor longus, brevis or magnus. | The intermuscular septa, two vasti and the short head of biceps femoris also attach here.
+ lb: Adductor tubercle | Adductor tubercle | | -9 4
a-125-2 | The hamstring part of a muscle inserts on the pinned landmark. Name the muscle and the nerve to that part. | adductor magnus + tibial / sciatic | Adductor magnus; the tibial part of the sciatic nerve. | The rest of the muscle is supplied by the obturator nerve.

= hip-bone | Hip bone, from the side | lower | 90 0 |
whole: sk: @leg
frame: sk: Hip bone
show: sk: Hip bone, Sacrum, Coccyx; jo: Sacrospinous ligament, Sacrotuberous ligament
+ lb: Anterior superior iliac spine | Anterior superior iliac spine
y2-212-32 | Name the muscle and the ligament attached to the pinned landmark. | sartorius + inguinal | Sartorius and the inguinal ligament. | It is also one end of the line used to find McBurney's point.
+ lb: Anterior inferior iliac spine | Anterior inferior iliac spine
y2-212-32 | Name the muscle that arises from the pinned landmark, and its nerve. | rectus femoris + femoral | Rectus femoris; the femoral nerve. | The iliofemoral ligament also starts here.
+ lb: Ischial tuberosity | Ischial tuberosity
y2-212-32 | Name the group of muscles that arises from the pinned landmark. | hamstring / biceps femoris / semitendinosus | The hamstrings. | It takes the body weight in sitting. The sacrotuberous ligament also attaches here.
+ jo: Sacrospinous ligament | Sacrospinous ligament
y2-212-42 | The pinned ligament ends on a bony point used to guide injections in labour. Name the nerve that is blocked there. | pudendal | The pudendal nerve, at the ischial spine. | The spine is felt through the vagina, and the nerve crosses just behind the ligament.
+ lb: Acetabular fossa | Acetabulum
a-125-1 | Name the three bones that meet in the pinned socket. | ilium + ischium + pubis | The ilium, ischium and pubis. | They are joined by the triradiate cartilage until about 14 to 16 years.

= ankle-lateral | Ankle, from the lateral side | lower | 78 -6 |
whole: sk: @leg
frame: sk: Talus, Calcaneus; jo: Anterior tibiofibular ligament
show: sk: Tibia, Fibula, @foot; jo: Anterior talofibular ligament, Calcaneofibular ligament, Posterior talofibular ligament, Anterior tibiofibular ligament, Posterior tibiofibular ligament, Interosseous membrane of leg, Calcaneocuboid ligament
+ jo: Anterior talofibular ligament | Anterior talofibular ligament
y2-211-15 | Name the movement that usually tears the pinned ligament. | inver | Inversion of the plantarflexed foot. | It is the weakest of the three lateral ligaments and the first to go in a sprain.
+ jo: Calcaneofibular ligament | Calcaneofibular ligament
y2-211-15 | Name the two joints crossed by the pinned ligament. | ankle / talocrural + subtalar / talocalcaneal | The ankle and subtalar joints. | It is usually torn second, after the anterior talofibular ligament.
+ jo: Anterior tibiofibular ligament | Anterior tibiofibular ligament
y2-211-9 | Name the type of joint held together by the pinned ligament. | fibrous / syndesmosis | A fibrous joint (syndesmosis). | The upper tibiofibular joint is synovial. Tearing the syndesmosis makes the ankle mortise unstable.

= ankle-medial | Ankle, from the medial side | lower | -90 0 |
whole: sk: @leg
frame: sk: Talus, Calcaneus, Navicular bone, Medial cuneiform bone; jo: Tibionavicular ligament
show: sk: Tibia, @foot; jo: Tibionavicular ligament, Tibiocalcaneal ligament, Posterior tibiotalar ligament, Plantar calcaneonavicular ligament, Long plantar ligament
+ jo: Tibiocalcaneal ligament | Deltoid (medial collateral) ligament of the ankle
y2-211-15 | Name the movement that the pinned ligament resists. | ever | Eversion. | It is so strong that the medial malleolus often breaks before the ligament tears.
+ jo: Plantar calcaneonavicular ligament | Plantar calcaneonavicular (spring) ligament
y2-211-16 | Name the bone whose head rests on the pinned ligament, and the arch it supports. | talus + medial | The talus; the medial longitudinal arch. | If it stretches, the talus sinks and the foot flattens.
+ sk: Navicular bone | Navicular
y2-211-16 | Name the muscle whose tendon mainly inserts on the pinned bone. | tibialis posterior / tib post | Tibialis posterior. | The tendon holds up the medial longitudinal arch.
+ sk: Calcaneus | Calcaneus
y2-211-13 | The pinned bone breaks when someone lands on their heels from a height. Name another part of the skeleton you must check. | spine / lumbar / vertebra / back | The spine (thoracolumbar vertebrae). | The force travels up the leg. Check the hips and the other heel too.
+ sk: Talus | Talus
y2-211-13 | The neck of the pinned bone is broken. Name the complication that threatens its body. | avascular / necro / avn | Avascular necrosis. | Blood enters mainly through the neck and runs backwards, and no muscle attaches to the bone.

# ---------------------------------------------------------------- THORAX
= heart-front | Heart, from the front | thorax | 0 0 | fv .02
whole: sk: @chest
frame: va: Right atrium, Left ventricle, Right ventricle, Aortic arch
show: va: Right atrium, Right ventricle, Left atrium, Left ventricle, Ascending aorta, Aortic arch, Pulmonary trunk, Bifurcation of pulmonary trunk, Left pulmonary artery, Right pulmonary artery, Superior vena cava, Inferior vena cava (thoracic part), Right coronary artery, Left coronary artery, Circumflex artery of heart, Anterior interventricular artery, Great cardiac vein, Middle cardiac vein, Right inferolateral branch of right coronary artery, Brachiocephalic trunk, Left common carotid artery, Left subclavian artery, Left superior pulmonary vein, Right superior pulmonary vein, Left inferior pulmonary vein, Right inferior pulmonary vein, Coronary sinus
+ va: Right ventricle | Right ventricle
a-108-5 | A stab wound just to the left of the sternum hits the pinned chamber first. Which vessel does this chamber pump into? | pulmonary | The pulmonary trunk. | It forms most of the front (sternocostal) surface of the heart, so it is the chamber most often injured.
a-108-1 | Which valve does blood cross to enter the pinned chamber? | tricuspid / right atrioventricular / right av | The tricuspid (right atrioventricular) valve. | Heard best at the lower left sternal edge.
+ va: Right atrium | Right atrium
a-108-10 | Which border of the heart on a chest X-ray does the pinned structure form? | right | The right border. | The superior vena cava continues the line upwards.
a-108-3 | Name the part of the conducting system that starts each beat in the wall of the pinned chamber, and the vessel that opens close by. | sino / sa node / san + superior vena cava / svc | The sinoatrial node, near the opening of the superior vena cava. | It lies at the top of the crista terminalis, and is usually fed by the right coronary artery.
+ va: Anterior interventricular artery | Left anterior descending (anterior interventricular) artery | a-left-anterior-descending-artery | .5 .5
a-134-2 | The pinned vessel is blocked. Name the two regions of heart muscle most at risk. | anterior / front + sept / apex | The anterior wall of the left ventricle and the anterior two-thirds of the septum (with the apex). | ST elevation appears in V1–V4. It is the most commonly blocked coronary artery.
a-134-3 | Name the vein that runs beside the pinned artery. | great cardiac | The great cardiac vein. | It drains into the coronary sinus on the back of the heart.
+ va: Right coronary artery | Right coronary artery | a-right-coronary-artery | .3 .5
a-134-2 | The pinned vessel is blocked and the pulse falls to 35. Name the part of the conducting system that has lost its supply. | av / atrioventricular / sa node / sinoatrial | The atrioventricular node (and often the sinoatrial node). | It also supplies the right ventricle and inferior wall: ST elevation in II, III and aVF.
a-134-2 | Name the opening in the aorta that gives rise to the pinned vessel. | right + sinus / cusp / coronary | The right aortic sinus. | Coronary arteries fill mainly in diastole, when the aortic valve is closed.
+ va: Pulmonary trunk | Pulmonary trunk | a-pulmonary-trunk
y2-213-21 | A clot lodges where the pinned vessel divides. Name this type of embolus. | saddle | A saddle embolus. | Both lungs lose their flow, and the right ventricle fails acutely.
a-134-7 | Name the pericardial space that lies behind the pinned vessel and the ascending aorta. | transverse | The transverse pericardial sinus. | A surgeon passes a clamp through it to occlude the great arteries.
+ va: Ascending aorta | Ascending aorta | a-ascending-aorta
a-134-1 | Name the only two branches of the pinned vessel. | coronary | The right and left coronary arteries. | A dissection here can block them or bleed into the pericardium, so it needs surgery.

= heart-back | Heart, from behind | thorax | 180 -10 | fv .02
whole: sk: @chest
frame: va: Right atrium, Left ventricle, Left atrium, Right ventricle
show: va: Right atrium, Right ventricle, Left atrium, Left ventricle, Ascending aorta, Aortic arch, Pulmonary trunk, Bifurcation of pulmonary trunk, Left pulmonary artery, Right pulmonary artery, Superior vena cava, Inferior vena cava (thoracic part), Right coronary artery, Left coronary artery, Circumflex artery of heart, Great cardiac vein, Middle cardiac vein, Right inferolateral branch of right coronary artery, Left superior pulmonary vein, Right superior pulmonary vein, Left inferior pulmonary vein, Right inferior pulmonary vein, Coronary sinus, Inferior vein of left ventricle
+ va: Left atrium | Left atrium
a-108-1 | The pinned chamber enlarges in mitral stenosis. Name the structure just behind it that is squashed. | oesophag / esophag / gullet | The oesophagus. | This causes dysphagia, and it is why transoesophageal echo gives such a clear view of the chamber.
a-108-1 | Name the vessels that open into the pinned chamber. | pulmonary vein | The four pulmonary veins. | Muscle sleeves round their openings are where most atrial fibrillation starts.
+ va: Coronary sinus | Coronary sinus
a-134-3 | Into which chamber does the pinned vessel open? | right atri | The right atrium. | It opens between the inferior vena cava and the tricuspid valve, and lies in the posterior atrioventricular groove.
+ va: Middle cardiac vein | Middle cardiac vein
a-134-3 | Name the artery that runs with the pinned vessel, and the vessel into which it drains. | posterior / inferior + coronary sinus | The posterior (inferior) interventricular artery; it drains into the coronary sinus. | They lie together in the posterior interventricular groove.
+ va: Left inferior pulmonary vein | Left inferior pulmonary vein
y2-213-21 | Is the blood in the pinned vessel rich or poor in oxygen, and which chamber does it enter? | rich / oxygenated / high + left atri | Oxygen-rich; the left atrium. | It is one of the few veins to carry oxygenated blood.

= coronaries | Vessels of the heart wall, from the front | thorax | -10 5 | fv .05
whole: va: Right atrium, Right ventricle, Left atrium, Left ventricle, Ascending aorta, Aortic arch, Pulmonary trunk, Superior vena cava, Inferior vena cava (thoracic part)
frame: va: Right coronary artery, Circumflex artery of heart, Anterior interventricular artery
ghost: va: Ascending aorta
show: va: Right coronary artery, Left coronary artery, Circumflex artery of heart, Anterior interventricular artery, Septal branches of anterior interventricular artery, Right inferolateral branch of right coronary artery
+ va: Circumflex artery of heart | Circumflex artery | a-circumflex-artery
a-134-2 | The pinned vessel is blocked. Name the wall of the left ventricle most affected. | lateral / posterior | The lateral wall (and part of the posterior wall). | Changes show in leads I, aVL, V5 and V6. Posterior infarcts are easily missed.
a-134-2 | Name the groove of the heart in which the pinned vessel runs. | atrioventricular / av / coronary sulcus / coronary groove | The left atrioventricular (coronary) groove. | It is a branch of the left coronary artery.
+ va: Left coronary artery | Left coronary artery | a-left-coronary-artery
a-134-2 | Name the two branches into which the pinned vessel divides. | anterior descending / lad / anterior interventricular + circumflex | The left anterior descending (anterior interventricular) and circumflex arteries. | Disease of this short vessel threatens most of the left ventricle.
+ va: Septal branches of anterior interventricular artery | Septal branches of the left anterior descending artery
a-108-3 | Name the part of the conducting system supplied by the pinned vessels. | bundle / his / right bundle / left bundle | The bundle branches. | An anterior infarct can therefore cause new bundle branch block.

= lungs-front | Lungs and airway, from the front | thorax | 0 0 |
whole: sk: @chest
frame: vi: /lobe of (left|right) lung$/
show: vi: /lobe of (left|right) lung$/, Trachea, Left main bronchus, Right main bronchus, Thyroid gland; sk: Thyroid cartilage, Cricoid cartilage
+ vi: Middle lobe of right lung | Middle lobe of the right lung
a-103-7 | Name the two fissures that bound the pinned structure. | horizontal / minor / transverse + oblique / major | The horizontal and oblique fissures. | Pneumonia here blurs the right heart border on an X-ray.
a-103-8 | Where on the chest would you listen to the pinned structure? | anterior / front / 4 / 5 / nipple / axilla | On the front of the right chest, between the 4th and 6th ribs. | It barely reaches the back, so listening only to the back misses it.
+ vi: Superior lobe of left lung | Superior (upper) lobe of the left lung
a-103-7 | Name the part of the pinned structure that corresponds to the middle lobe on the other side. | lingula | The lingula. | The left lung has only two lobes, because the heart takes up space. The cardiac notch lies in this lobe.
+ vi: Trachea | Trachea
a-103-6 | Name the structure directly behind the pinned organ. | oesophag / esophag / gullet | The oesophagus. | The C-shaped cartilages are open at the back, which lets the oesophagus expand.
a-103-5 | At which vertebral level (or surface landmark) does the pinned structure divide? | t4 / t5 / 4 / 5 / sternal angle / louis | At the sternal angle (T4–T5). | The carina is the ridge inside the division. It widens if nodes beneath it enlarge.

= bronchi | Airways, from the front | thorax | 0 0 |
whole: sk: @chest
frame: vi: Trachea, /bronchus/
show: vi: Trachea, /bronchus/
+ vi: Right main bronchus | Right main bronchus
a-103-5 | Why do inhaled objects go into the pinned structure more often than into its partner? | wide + vertical / steep / straight / upright | It is wider, shorter and more vertical. | In an upright adult they usually lodge in the right lower lobe.
+ vi: Left main bronchus | Left main bronchus
a-103-5 | Name the great vessel that arches over the pinned structure. | aort | The arch of the aorta. | The azygos vein arches over the right main bronchus.
+ vi: Right inferior lobar bronchus | Right lower lobe bronchus
a-103-5 | A patient vomits while lying flat. Name the segment of the lobe supplied by the pinned bronchus that is most likely to be affected. | superior / apical / 6 | The superior (apical) segment of the lower lobe. | Its bronchus is the first to leave backwards, so liquid runs into it when lying down.
y2-213-20 | A surgeon can remove one segment beyond the pinned structure without harming its neighbours. Name the two structures that lie at the centre of each segment. | bronchus / bronch + artery / arter | A segmental (tertiary) bronchus and its branch of the pulmonary artery. | The veins run between segments and mark the surgeon's planes.

= pulmonary-vessels | Vessels of the lungs, from the front | thorax | 0 0 | fv .02
whole: sk: @chest
frame: va: /of (right|left) lung$/, Pulmonary trunk
show: va: /(lobar|segmental|lingular) artery of (right|left) lung$/, /vein of (right|left) lung$/, Pulmonary trunk, Bifurcation of pulmonary trunk, Left pulmonary artery, Right pulmonary artery, Left superior pulmonary vein, Right superior pulmonary vein, Left inferior pulmonary vein, Right inferior pulmonary vein; vi: Trachea, Left main bronchus, Right main bronchus
+ va: Right pulmonary artery | Right pulmonary artery
y2-213-19 | A clot from a leg vein reaches the pinned vessel. Name the last heart chamber it passed through. | right ventric | The right ventricle. | Path: femoral vein, inferior vena cava, right atrium, right ventricle, pulmonary trunk.
y2-213-23 | The lung tissue beyond a small clot in the pinned vessel may survive. Name the second blood supply. | bronchial | The bronchial arteries. | They come from the descending aorta and the intercostal arteries, and carry oxygenated blood at systemic pressure.
+ va: Left pulmonary artery | Left pulmonary artery
y2-213-21 | Name the fibrous cord that joins the pinned vessel to the arch of the aorta. | ligamentum arteriosum / arteriosum | The ligamentum arteriosum. | It is the remains of the ductus arteriosus. The left recurrent laryngeal nerve hooks round beside it.

= great-vessels | Great vessels of the upper chest, from the front | thorax | 0 0 | fn .08 fv .02
whole: [uncut] sk: @chest
frame: va: Aortic arch, Superior vena cava, Left brachiocephalic vein, Right common carotid artery, Left subclavian artery
show: sk: @cspine, @tspine, First rib!, Second rib!; vi: Trachea, Left main bronchus, Right main bronchus; va: Aortic arch, Ascending aorta, Thoracic aorta, Brachiocephalic trunk, Right common carotid artery, Left common carotid artery, Right subclavian artery, Left subclavian artery, Superior vena cava, Right brachiocephalic vein, Left brachiocephalic vein, Internal jugular vein!, Left subclavian vein, Right subclavian vein; ne: Vagus nerve (X)!
cut: [va] 0 1 0 144.5
+ va: Brachiocephalic trunk | Brachiocephalic trunk | a-brachiocephalic-trunk
a-127-16 | Name the two branches of the pinned vessel. | right subclavian / subclavian + carotid | The right subclavian and right common carotid arteries. | It is the first branch of the arch, and there is only one, on the right.
+ va: Left brachiocephalic vein | Left brachiocephalic vein
a-127-17 | Name the two veins that join to form the pinned vessel. | internal jugular + subclavian | The left internal jugular and left subclavian veins. | The thoracic duct enters where they meet.
a-127-17 | Name the vessel formed when the pinned vein joins its partner. | superior vena cava / svc | The superior vena cava. | They join behind the first right costal cartilage. The left one is longer and crosses the midline.
+ va: Superior vena cava | Superior vena cava
y2-237-15 | A lung tumour presses on the pinned vessel. Name one sign in the face or neck. | swell / swollen / oedema / edema / distend / dilated / vein / plethora / red / flush / cyanos | Facial swelling, a red or dusky face, or distended neck veins that do not pulsate. | Superior vena cava obstruction is an oncological emergency.
+ va: Left subclavian artery | Left subclavian artery | a-subclavian-artery
a-127-11 | Name the muscle of the neck that divides the pinned vessel into three parts. | scalen + anterior | Scalenus anterior. | The subclavian vein runs in front of the muscle, and the artery and brachial plexus behind it.
+ va: Aortic arch | Arch of the aorta | a-arch-of-the-aorta
a-108-9 | An aneurysm of the pinned vessel makes the voice hoarse. Name the nerve that is stretched. | recurrent laryngeal | The left recurrent laryngeal nerve. | It hooks under the arch beside the ligamentum arteriosum. The right one hooks under the subclavian artery.

= mediastinum-post | Posterior mediastinum, from the front, heart and lungs removed | thorax | 0 0 | fn .07 fv .03
whole: sk: @chest
frame: va: Thoracic aorta, Azygos vein
cut: [sk ne] 0 0 1 2.5
show: sk: @tspine, @lspine, /rib\.[lr]$/; vi: Oesophagus; va: Thoracic aorta, Azygos vein, Hemi-azygos vein, Accessory hemi-azygos vein, Posterior intercostal arteries!, Abdominal aorta; ne: Sympathetic trunk!, Ganglia of sympathetic trunk!, Intercostal nerves!
+ va: Azygos vein | Azygos vein | | .5 .5
a-135-11 | Into which vessel does the pinned vein empty? | superior vena cava / svc | The superior vena cava. | It arches over the root of the right lung, and gives blood a way round if the inferior vena cava is blocked.
+ vi: Oesophagus | Oesophagus | | .5 .6
a-104-1 | Name the level at which the pinned structure passes through the diaphragm, and the nerve that goes with it. | 10 / t10 + vagus / vagal | T10, with the vagal trunks. | Caval opening T8, oesophageal T10, aortic T12.
y2-229-19 | The veins at the lower end of the pinned structure swell in cirrhosis. Name the systemic vein they drain into. | azygos | The azygos vein. | Blood from the left gastric (portal) vein is diverted here, and the varices can bleed heavily.
+ va: Thoracic aorta | Descending thoracic aorta | a-descending-thoracic-aorta
a-134-1 | Name the level at which the pinned vessel passes through the diaphragm. | t12 / 12 | T12, behind the median arcuate ligament. | The thoracic duct and azygos vein usually go with it.

= sympathetic | Side of the thoracic spine, from the right and front, ribs cut short | thorax | -45 0 | fn .12 fv .02 w 640 h 800
whole: sk: @chest
frame: sk: Vertebra T4, Vertebra T5, Vertebra T6, Vertebra T7, Vertebra T8, Vertebra T9
show: sk: @tspine, /rib\.[lr]$/; jo: /^Intervertebral disc T/; ne: Sympathetic trunk!, Ganglia of sympathetic trunk!, Intercostal nerves!; va: Posterior intercostal arteries!
cut: [sk ne va] 0 0 1 -1.2
+ ne: Sympathetic trunk> | Sympathetic trunk | | .5 .5
a-104-4 | The pinned structure gives off nerves from T5 to T12 that supply the gut. Name them. | splanchnic | The greater, lesser and least splanchnic nerves. | They carry preganglionic fibres to the coeliac and other prevertebral ganglia.
a-103-13 | Name the effect of stimulating the pinned structure on the bronchi. | dilat / bronchodilat / relax / widen / open | Bronchodilation. | The vagus does the opposite: it constricts the bronchi and increases secretions.

= chest-wall | Chest wall, from the side | thorax | 60 0 | fn .1 fv .06
whole: sk: @chest
frame: sk: @ribs
show: sk: @ribsall, @tspine; mu: External intercostal muscles, Internal intercostal muscles; ne: Intercostal nerves
+ mu: External intercostal muscles | External intercostals | m-external-intercostals
a-106-2 | Name the phase of breathing that the pinned muscles help. | inspir / breathing in / inhal | Inspiration. | They lift the ribs. Their fibres run down and forwards, like hands in pockets.
a-106-9 | A chest drain is passed through the pinned muscles. Next to which border of the rib should it go, and why? | upper / superior / above / top + nerve / bundle / vessel / artery / vein | Along the upper border of the rib below, to miss the neurovascular bundle. | Vein, artery and nerve run in the costal groove, under the rib above.
+ sk: Fifth rib | Fifth rib
a-106-9 | Name the two muscles that form the front and back borders of the safe triangle near the pinned bone. | pectoralis major / pectoral + latissimus | Pectoralis major (front) and latissimus dorsi (back). | The base is the level of the nipple (5th intercostal space) and the apex is below the axilla.

= chest-wall-inside | Front of the chest wall, seen from inside | thorax | 180 0 | fv .06 fn .08
whole: self
frame: sk: Body of sternum, Manubrium of sternum; mu: Transversus thoracis muscle!
show: sk: /^Costal cartilage/, Manubrium of sternum, Body of sternum, Xiphoid process, /^(First|Second|Third|Fourth|Fifth|Sixth|Seventh|Eighth) rib\.[lr]$/; mu: Transversus thoracis muscle!, Internal intercostal muscles!; va: Internal thoracic artery!, Superior epigastric artery!, Musculophrenic artery!
cut: 0 0 -1 1
+ va: Internal thoracic artery | Internal thoracic artery | a-internal-thoracic-artery | .5 .6
a-106-4 | Name the vessel that gives rise to the pinned artery, and one of its two terminal branches. | subclavian + epigastric / musculophrenic | The subclavian artery; it ends as the superior epigastric and musculophrenic arteries. | It supplies the anterior intercostal arteries of the upper six spaces and the medial breast.

= diaphragm | Floor of the chest, from below | thorax | 0 -72 | fv .02
whole: self
frame: mu: Diaphragm
cut: 0 -1 0 -108
show: mu: Diaphragm, Psoas major!, Quadratus lumborum muscle!; sk: @lspine, Vertebra T12, Vertebra T11, Vertebra T10, @ribsall; va: Abdominal aorta, Inferior vena cava (abdominal part), Inferior vena cava (thoracic part), Thoracic aorta; vi: Oesophagus
+ mu: Diaphragm | Diaphragm | m-diaphragm | .8 .4
y2-229-26 | Blood under the pinned structure causes pain at the tip of the shoulder. Name the nerve and roots that explain this. | phrenic + 3 + 5 | The phrenic nerve (C3, C4, C5). | The skin over the shoulder shares the same roots (C4).
a-127-19 | The nerve to the left half of the pinned muscle is cut in the neck. What will the chest X-ray show? | raised / elevat / high | A raised left half of the diaphragm. | It also moves the wrong way (up on sniffing).
+ va: Inferior vena cava (abdominal part) | Inferior vena cava
y2-229-25 | Name the level at which the pinned vessel passes through the diaphragm, and the nerve that goes with it. | 8 / t8 + phrenic | T8, with branches of the right phrenic nerve. | The opening is in the central tendon, so it widens on inspiration and helps venous return.
+ va: Abdominal aorta | Aorta
y2-229-25 | Name the two other structures that usually pass through the diaphragm with the pinned vessel. | thoracic duct + azygos | The thoracic duct and the azygos vein. | This is the aortic hiatus, at T12.

= breast-front | Left breast, from the front, skin removed | thorax | 0 0 |
frame: hf: fat
show: hf: fat, areola, areolar tubercles, nipple
+ hf: fat | Axillary tail (of Spence) | | part .9 .1
y2-228-24 | A cancer starts in the pinned part. Name the group of lymph nodes it usually reaches first. | axilla / pectoral / anterior | The axillary nodes (first the pectoral, or anterior, group). | About 75% of the lymph from the breast goes to the axilla.
y2-228-23 | Name the quadrant that includes the pinned part, where most cancers are found. | upper outer / outer upper / upper lateral / superolateral / superior lateral | The upper outer quadrant. | It holds the most glandular tissue, so always examine as far as the axilla.
+ hf: /^fat\.l$/ | Medial part of the breast | | part .1 .55
y2-228-23 | Name the artery that gives the main supply to the pinned part. | internal thoracic / internal mammary | The internal thoracic artery, by its perforating branches. | It supplies about 60% of the breast. The lateral thoracic artery supplies much of the outer part.
y2-228-24 | A cancer in the pinned part may spread to nodes outside the axilla. Name them. | internal thoracic / internal mammary / parasternal | The internal thoracic (parasternal) nodes. | They lie beside the sternum, so the axilla can be clear when these are involved.
+ hf: /^areola/ | Areola | | .2 .5
y2-228-23 | Name the glands of the pinned area that enlarge in pregnancy. | montgomery / areolar / sebaceous | Montgomery's (areolar) glands. | They oil the skin for breastfeeding. The area also becomes darker.

= breast-inside | Left breast, skin and fat removed | thorax | 0 0 |
frame: hf: mammary lobes, areola
show: hf: areola, areolar tubercles, nipple, mammary lobes, main lactiferous ducts, main lactiferous sinuses, suspensory ligaments
+ hf: mammary lobes | Glandular lobe | | .05 .3
y2-228-23 | Name the hormone that makes the pinned tissue produce milk, and the gland that releases it. | prolactin + anterior pituitary / pituitary | Prolactin, from the anterior pituitary. | Oxytocin, from the posterior pituitary, lets the milk down.
y2-228-23 | What replaces the pinned tissue after the menopause, and how does this change a mammogram? | fat / adipose + dens / dark / easier / clear | Fat; the breast is less dense, so the mammogram is easier to read. | Dense tissue and cancers both look white, so cancers are harder to see in younger women.
+ hf: main lactiferous ducts | Lactiferous ducts | | .35 .25
y2-228-23 | Cancer grows into the pinned structures. Name the change you may see at the nipple. | retract / invert / inver / pull / drawn / indrawn / discharge / blood | The nipple is pulled in (retraction). | A new change on one side needs an urgent referral. There may also be a bloody discharge.
+ hf: suspensory ligaments | Suspensory (Cooper's) ligaments | | .2 .35
y2-228-23 | A cancer pulls on the pinned structures. Name the change you would see in the skin. | dimpl / tether / pucker | Dimpling of the skin. | Peau d'orange has a different cause: blocked lymphatics.
+ hf: nipple | Nipple
y2-228-23 | Name the dermatome that usually includes the pinned structure. | t4 / fourth thoracic / 4 | T4. | Sensation comes from the cutaneous branches of the intercostal nerves T4 to T6.

# ---------------------------------------------------------------- ABDOMEN
= abdo-wall | Abdominal wall, from the front, outer layer removed on the body's right | abdomen | 0 0 | fv .06
whole: sk: @trunk
frame: mu: External abdominal oblique muscle, Internal abdominal oblique muscle>, Rectus abdominis muscle
show: sk: @pelvis, @ribsall, @lspine, Femur!; mu: External abdominal oblique muscle, Rectus abdominis muscle, Internal abdominal oblique muscle>, Rectus abdominis muscle>, Linea alba, Inguinal ligament!, Pyramidalis muscle!
+ mu: Rectus abdominis muscle> | Rectus abdominis | m-rectus-abdominis
a-102-2 | Name the two arteries that join end to end behind the pinned muscle. | superior + inferior + epigastric | The superior and inferior epigastric arteries. | They link the subclavian and external iliac systems, a route round a blocked aorta.
+ mu: External abdominal oblique muscle | External oblique | m-external-oblique | .85 .5
y2-212-38 | Name the ligament formed by the lower edge of the pinned muscle's aponeurosis. | inguinal | The inguinal ligament. | The same aponeurosis splits to make the superficial inguinal ring.
+ mu: Internal abdominal oblique muscle> | Internal oblique | m-internal-oblique | .18 .5
y2-212-38 | Name the layer of the spermatic cord that comes from the pinned muscle. | cremaster | The cremasteric muscle and fascia. | External oblique gives the external spermatic fascia, and transversalis fascia the internal.
+ mu: Inguinal ligament | Inguinal ligament
y2-210-61 | A hernia comes out below and lateral to the pubic tubercle, under the pinned structure. Name the hernia. | femoral | A femoral hernia. | It strangulates more often than an inguinal hernia, because the femoral ring is narrow and rigid.

= abdo-front | Abdominal organs, from the front | abdomen | 0 0 | w 640 h 800
whole: sk: @trunk
frame: vi: Liver, Stomach, Ascending colon, Descending colon; sk: Hip bone!
show: sk: @lspine, Vertebra T12, Vertebra T11, @pelvis; vi: Liver, Gallbladder, Stomach, Spleen, Transverse colon, Ascending colon, Descending colon, Sigmoid colon, Jejunum, Duodenum, Vermiform appendix, Oesophagus, Free taenia
+ vi: Stomach | Stomach
a-104-3 | Name the main artery of the lesser curvature of the pinned organ, and the trunk it comes from. | left gastric + coeliac / celiac | The left gastric artery, from the coeliac trunk. | It joins the right gastric artery. A posterior ulcer of the lesser curve can erode it.
a-104-3 | Name the nerve that makes the pinned organ secrete acid and empty. | vagus / vagal | The vagus nerve. | The anterior trunk comes mostly from the left vagus, the posterior from the right.
+ vi: Transverse colon | Transverse colon
y2-206-32 | Name the two arteries that supply the pinned organ, one for each part of the embryonic gut. | middle colic / superior mesenteric + left colic / inferior mesenteric | The middle colic (superior mesenteric) and left colic (inferior mesenteric) arteries. | Midgut becomes hindgut two-thirds of the way along, near the splenic flexure.
a-104-5 | Where on the abdomen is early pain from the first part of the pinned organ felt? | umbilic / periumbilical / around the navel | Around the umbilicus (T10). | It is midgut. Pain from the last third (hindgut) is felt below the umbilicus.

= colon | Large bowel, from the front | abdomen | 0 0 |
frame: vi: Ascending colon, Descending colon, Transverse colon, Sigmoid colon
show: sk: @lspine, @pelvis; vi: Transverse colon, Ascending colon, Descending colon, Sigmoid colon, Vermiform appendix, Free taenia, Omental taenia
+ vi: Descending colon | Descending colon | | .7 .3
y2-206-32 | Is the pinned organ intraperitoneal or retroperitoneal, and which artery supplies it? | retro + inferior mesenteric / left colic | Retroperitoneal; the inferior mesenteric artery (left colic branch). | The ascending and descending colon are fixed. The transverse and sigmoid colon have mesenteries.
+ vi: Descending colon | Sigmoid colon | | .15 .93
y2-206-35 | The pinned organ can twist on itself. Name the structure that allows this. | mesenter / mesocolon | Its long mesentery (the sigmoid mesocolon). | Sigmoid volvulus gives a coffee-bean shape on an abdominal X-ray.
+ vi: Sigmoid colon | Rectum
y2-206-39 | The veins of the pinned organ drain to two systems. Name one vessel from each: portal, then systemic. | superior rectal / superior anorectal / inferior mesenteric / splenic + middle / inferior rectal / internal iliac / internal pudendal | Portal: superior rectal vein, to the inferior mesenteric. Systemic: middle and inferior rectal veins, to the internal iliac. | So a low rectal cancer can spread to the lungs without passing through the liver.
y2-206-35 | Name the gland that you can feel through the front wall of the pinned organ in a man. | prostat | The prostate. | In a woman you feel the cervix. The peritoneum covers only the upper two-thirds of the organ.
+ vi: Ascending colon | Ascending colon | | .4 .45
y2-206-32 | Name the lymph nodes and vessels to be removed with a tumour of the pinned organ: which main artery do they follow? | superior mesenteric / sma / ileocolic / right colic | The superior mesenteric artery (ileocolic and right colic branches). | Lymph from the gut runs back along the arteries that supply it.

= stomach-bed | Upper abdomen, liver and stomach removed | abdomen | 0 5 | fv .02
whole: sk: @trunk
frame: vi: Pancreas, Spleen, Duodenum
show: sk: @lspine, Vertebra T12, Vertebra T11, Vertebra T10; vi: Pancreas, Spleen, Duodenum, Kidney!, Suprarenal gland!, Gallbladder; va: Abdominal aorta, Coeliac trunk, Splenic artery, Common hepatic artery, Proper hepatic artery, Gastroduodenal artery, Left gastric artery, Superior mesenteric artery, Superior mesenteric vein, Inferior vena cava (abdominal part), Hepatic portal vein, Left renal vein, Right renal vein
+ vi: Spleen | Spleen
y2-229-20 | Name the ribs that lie over the pinned organ. | 9 + 11 | The 9th, 10th and 11th ribs, on the left. | Fractures of these ribs can tear it. Its long axis follows the 10th rib.
y2-229-22 | Name the vessel that supplies the pinned organ, and the trunk it comes from. | splenic + coeliac / celiac | The splenic artery, from the coeliac trunk. | It winds along the top of the pancreas.
y2-229-21 | The pinned organ has been removed. What do the bacteria that are now most dangerous have in common? | capsul / encapsulated | They are encapsulated bacteria (pneumococcus, meningococcus, Haemophilus influenzae type b). | The spleen clears opsonised bacteria, so patients also need standby or long-term antibiotics.
+ vi: Pancreas | Pancreas
a-132-3 | A tumour in the head of the pinned organ causes painless jaundice. Name the structure it blocks. | bile duct / common bile | The (common) bile duct. | It runs through or behind the head. A palpable gallbladder with jaundice suggests a tumour, not a stone.
a-132-7 | Name the two main arteries whose branches meet in the head of the pinned organ. | coeliac / celiac / gastroduodenal + superior mesenteric / sma | The coeliac trunk (through the gastroduodenal) and the superior mesenteric artery. | The body and tail are supplied by the splenic artery.
+ vi: Duodenum | Duodenum
a-104-3 | An ulcer erodes the back wall of the first part of the pinned organ. Name the artery that bleeds. | gastroduodenal | The gastroduodenal artery. | Ulcers of the front wall perforate into the peritoneal cavity instead.
a-132-2 | Name the opening in the second part of the pinned organ through which bile and pancreatic juice enter. | papilla / ampulla / vater | The major duodenal papilla (ampulla of Vater). | It marks the join between foregut and midgut.
a-132-2 | Name the hormone released from the pinned organ that makes the gallbladder contract. | cholecystokinin / cck | Cholecystokinin. | It is released when fat reaches the duodenum, which is why fatty food brings on biliary pain.

= coeliac | Coeliac trunk and its branches | abdomen | 10 0 | fv .04
whole: sk: @trunk
frame: va: Coeliac trunk, Splenic artery, Proper hepatic artery, Gastroduodenal artery, Left gastric artery
ghost: vi: Pancreas, Duodenum
show: sk: Vertebra T11, Vertebra T12, Vertebra L1, Vertebra L2, Vertebra L3; va: Abdominal aorta, Coeliac trunk, Splenic artery, Common hepatic artery, Proper hepatic artery, Gastroduodenal artery, Left gastric artery, Superior mesenteric artery, Left renal artery, Right renal artery, Anterior inferior pancreaticoduodenal artery
+ va: Splenic artery | Splenic artery | a-splenic-artery | .5 .5
a-104-3 | Apart from the spleen, name two organs supplied by the pinned vessel. | pancreas + stomach | The pancreas (body and tail) and the stomach (short gastric and left gastro-omental branches). | Pancreatitis can weaken its wall and cause an aneurysm.
+ va: Left gastric artery | Left gastric artery | a-left-gastric-artery | .5 .3
a-104-3 | Name the other organ, besides the stomach, that the pinned vessel supplies. | oesophag / esophag / gullet | The lower oesophagus. | Its vein is part of the portal system, which is why oesophageal varices form.
+ va: Common hepatic artery | Common hepatic artery | a-common-hepatic-artery | .4 .6
a-104-3 | Name the two terminal branches of the pinned vessel. | gastroduodenal + hepatic | The gastroduodenal artery and the hepatic artery proper. | The hepatic artery proper gives the right and left hepatic arteries.
+ va: Superior mesenteric artery | Superior mesenteric artery | a-superior-mesenteric-artery
a-135-10 | At which vertebral level does the pinned vessel leave the aorta? | l1 / 1 | L1. | Coeliac trunk T12, superior mesenteric L1, inferior mesenteric L3.
a-135-10 | A clot blocks the pinned vessel. Name the part of the gut, from start to finish, that is at risk. | duoden / jejun / ileum / small + transverse / colon | The midgut: from the second part of the duodenum to two-thirds of the way along the transverse colon. | Severe pain with few signs, often in someone with atrial fibrillation.

= mesenteric | Arteries of the bowel | abdomen | 0 0 | fv .05
whole: sk: @trunk
frame: va: Ileocolic artery, Sigmoid arteries, Middle colic artery, Left colic artery
ghost: vi: Ascending colon, Descending colon, Sigmoid colon, Vermiform appendix
show: sk: @lspine, Sacrum; va: Abdominal aorta, Superior mesenteric artery, Ileocolic artery, Right colic artery, Middle colic artery, Inferior mesenteric artery, Left colic artery, Ascending branch of left colic artery, Descending branch of left colic artery, Sigmoid arteries, Superior anorectal artery, Appendicular artery, Marginal artery, Common iliac artery!, Ileal branch of ileocolic artery, Colic branch of ileocolic artery
+ va: Ileocolic artery | Ileocolic artery | | .15 .7
y2-206-33 | Name the branch of the pinned vessel that is an end artery, and why that matters. | appendic + gangren / perforat / necro / infarct / ischaem / ischem | The appendicular artery. If swelling blocks it, the appendix becomes gangrenous and perforates. | The ileocolic artery is a branch of the superior mesenteric artery.
+ va: Inferior mesenteric artery | Inferior mesenteric artery | a-inferior-mesenteric-artery
a-135-10 | At which vertebral level does the pinned vessel arise? | l3 / 3 | L3. | It supplies the hindgut: from the last third of the transverse colon to the upper anal canal.
y2-206-32 | The pinned vessel is covered during repair of an aortic aneurysm. Which flexure of the colon is most at risk? | splenic / left | The splenic flexure (Griffiths' point). | It is a watershed between the superior and inferior mesenteric arteries, joined only by the marginal artery.
+ va: Superior anorectal artery | Superior rectal artery
y2-206-39 | Name the vessel that continues as the pinned artery, and the level at which it changes name. | inferior mesenteric + brim / common iliac / iliac vessel | The inferior mesenteric artery, as it crosses the pelvic brim. | The middle and inferior rectal arteries come from the internal iliac system.
+ va: Middle colic artery | Middle colic artery | | .7 .4
y2-206-32 | Name the vessel that gives rise to the pinned artery. | superior mesenteric / sma | The superior mesenteric artery. | It runs in the transverse mesocolon.

= portal | Veins of the abdomen, from the front | abdomen | 0 0 | fv .05
whole: sk: @trunk
frame: va: Hepatic portal vein, Splenic vein, Superior mesenteric vein, Inferior mesenteric vein
ghost: vi: Spleen, Pancreas
show: sk: @lspine; va: Hepatic portal vein, Splenic vein, Superior mesenteric vein, Inferior mesenteric vein, Right gastro-omental vein, Left gastro-omental vein, Middle colic vein, Right colic vein, Sigmoid veins
+ va: Hepatic portal vein | Hepatic portal vein | | .5 .3
y2-229-19 | Name the two veins that join to form the pinned vessel, and the organ in front of the join. | splenic + superior mesenteric + pancreas / pancreatic | The splenic and superior mesenteric veins, behind the neck of the pancreas. | A tumour of the neck of the pancreas can invade or block it.
y2-229-19 | Pressure rises in the pinned vessel. Name one place, apart from the oesophagus, where veins swell. | umbilic / caput / rect / anal / anorect / haemorrh / retroperiton | Around the umbilicus (caput medusae) or in the rectum. | These are the portosystemic anastomoses. Splenomegaly and ascites are other signs.
+ va: Inferior mesenteric vein | Inferior mesenteric vein
y2-206-39 | Into which vessel does the pinned vein usually drain? | splenic | The splenic vein. | A rectal or sigmoid cancer therefore spreads first to the liver.
+ va: Splenic vein | Splenic vein | | .5 .5
y2-229-22 | A clot fills the pinned vessel after pancreatitis. Name the organ that enlarges, and the place where varices form. | spleen + stomach / gastric | The spleen; gastric varices. | The vein runs directly behind the pancreas.

= liver-below | Liver, from below and behind | abdomen | 180 -35 |
whole: sk: @trunk
frame: vi: Liver, /segment of liver/
show: vi: /segment of liver/, Gallbladder, Bile duct; va: Hepatic portal vein, Proper hepatic artery, Inferior vena cava (abdominal part)
+ vi: Posterior segment of liver (I) | Caudate lobe (segment I)
y2-229-27 | The hepatic veins clot, yet the pinned segment is spared. Name the vessel into which it drains directly. | inferior vena cava / ivc / vena cava | The inferior vena cava. | This is Budd-Chiari syndrome, and the segment enlarges to compensate.
+ vi: Gallbladder | Gallbladder
a-132-1 | The pinned organ is inflamed and causes pain at the tip of the right shoulder. Name the nerve responsible. | phrenic | The right phrenic nerve (C3–C5). | The peritoneum under the diaphragm is irritated. Pain on breathing in with a hand under the ribs is Murphy's sign. | was: An inflamed pinned organ causes pain in the tip of the right shoulder. Name the nerve responsible.
a-132-1 | Name the artery that supplies the pinned organ, and the triangle where a surgeon looks for it. | cystic + calot / hepatobiliary / cystohepatic | The cystic artery, in Calot's (cystohepatic) triangle. | It usually comes from the right hepatic artery.

= biliary | Under the liver, from the front, duodenum and pancreas removed | abdomen | -10 0 |
whole: sk: @trunk
frame: vi: Gallbladder, Bile duct
show: vi: Gallbladder, Bile duct; sk: Vertebra T12, Vertebra L1, Vertebra L2, Vertebra L3
+ vi: Bile duct | Bile duct | | .75 .65
a-132-5 | A stone sticks at the lower end of the pinned structure. Name two conditions that can follow. | 2 of: jaundice, obstruct / cholangitis / pancreatitis | Obstructive jaundice (with cholangitis) and acute pancreatitis. | The bile duct and pancreatic duct share a final opening.
a-132-2 | Name the two ducts that join to form the pinned structure. | cystic + hepatic | The cystic duct and the common hepatic duct. | It runs in the free edge of the lesser omentum, then behind the duodenum and the head of the pancreas.

= kidneys | Back of the abdomen, from the front | abdomen | 0 0 | fv .02 w 640 h 800
whole: sk: @trunk
frame: vi: Kidney!, Suprarenal gland!; va: Abdominal aorta, Common iliac artery!
show: sk: @lspine, Vertebra T12, Vertebra T11, @pelvis, Twelfth rib!, Eleventh rib!; vi: Kidney!, Suprarenal gland!, Ureter!, Renal pelvis!, Urinary bladder; va: Abdominal aorta, Inferior vena cava (abdominal part), Left renal vein, Right renal vein, Left renal artery, Right renal artery, Coeliac trunk, Superior mesenteric artery, Inferior mesenteric artery, Left testicular vein, Right testicular vein, Left testicular artery, Common iliac artery!, Common iliac vein!, Inferior suprarenal artery!; mu: Quadratus lumborum muscle!
+ vi: Kidney | Left kidney
a-135-4 | Name two organs that lie in front of the pinned organ. | 2 of: spleen / stomach / pancreas / jejun, small bowel, small intestine / colon, splenic flexure | Any two of the stomach, spleen, pancreas (tail), jejunum and descending colon. | In front of the right kidney lie the liver, duodenum and right colic flexure.
a-135-13 | Which kidney sits lower, and why? | right + liver | The right, because of the liver. | The hilum of the left is at L1, and the right a little lower.
+ vi: Suprarenal gland | Left suprarenal gland
a-135-7 | Into which vessel does the vein of the pinned organ drain? | left renal | The left renal vein. | The right suprarenal vein is short and drains straight into the inferior vena cava, which makes surgery riskier.
a-135-7 | Name the three sources of arterial blood to the pinned organ. | inferior phrenic / phrenic + aort + renal | The inferior phrenic artery, the aorta and the renal artery. | They give the superior, middle and inferior suprarenal arteries.
+ va: Left renal vein | Left renal vein
a-135-11 | Name the artery that crosses in front of the pinned vessel and can compress it. | superior mesenteric / sma | The superior mesenteric artery. | The vein passes between it and the aorta: nutcracker syndrome.
a-141-12 | A tumour grows along the pinned vessel. What swelling may appear in the scrotum, and on which side? | varicocele + left | A left varicocele. | The left testicular vein drains into the left renal vein. The right drains into the inferior vena cava.
+ vi: Ureter | Ureter | | .4 .5
a-111-2 | Name the three narrow places where a stone sticks in the pinned structure. | pelvi / pelviureteric / puj + brim / iliac + vesic / bladder / vuj | The pelviureteric junction, the pelvic brim (crossing the iliac vessels) and the vesico-ureteric junction. | The last is the narrowest.
a-111-4 | Pain from a stone in the pinned structure runs from loin to groin. Name the spinal segments involved. | t11 / t12 / l1 / l2 / 11 / 12 | T11–L2. | The pain moves down as the stone moves down.
+ va: Abdominal aorta | Abdominal aorta | a-abdominal-aorta | .5 .8
a-135-10 | At which vertebral level does the pinned vessel divide? | l4 / 4 | L4. | This is about the level of the umbilicus and the iliac crests. Most aneurysms lie between the renal arteries and this point.
+ va: Inferior vena cava (abdominal part) | Inferior vena cava
a-135-11 | Name the two vessels that join to form the pinned vessel, and the level. | common iliac + 5 / l5 | The right and left common iliac veins, at L5. | It lies to the right of the aorta.

= post-wall | Posterior abdominal wall and its nerves | abdomen | 0 0 | fn .1 w 640 h 800
whole: sk: @trunk
frame: mu: Quadratus lumborum muscle!, Iliacus muscle!; sk: Hip bone!
show: sk: @lspine, Vertebra T12, Vertebra T11, @pelvis, Eleventh rib!, Twelfth rib!, Femur!; mu: Psoas major!, Quadratus lumborum muscle!, Iliacus muscle!; ne: Iliohypogastric nerve, Ilio-inguinal nerve, Lateral femoral cutaneous nerve, Femoral nerve, Genitofemoral nerve, Femoral branch of genitofemoral nerve, Genital branch of genitofemoral nerve, Obturator nerve
+ mu: Psoas major> | Psoas major | m-psoas-major
a-135-9 | An abscess tracks down the sheath of the pinned muscle. Where does the lump appear? | groin / inguinal / femoral / thigh | In the groin, below the inguinal ligament. | Classically from tuberculosis of the spine. The hip is held bent because stretching the muscle hurts.
a-135-9 | X | flex | Flexion of the hip (and bending of the trunk). | An inflamed retrocaecal appendix irritates it, so extending the right hip is painful (psoas sign).
+ mu: Quadratus lumborum muscle> | Quadratus lumborum | m-quadratus-lumborum
a-135-9 | Name the pinned muscle's action on the trunk and on the last rib. | lateral / side / bend + 12 / rib / fix / steady | It bends the trunk to the side and steadies the 12th rib. | Holding the rib still gives the diaphragm a firm base in breathing.
+ ne: Genitofemoral nerve | Genitofemoral nerve | n-genitofemoral-nerve
a-141-8 | Name the reflex tested by stroking the inner thigh that uses the pinned nerve. | cremaster | The cremasteric reflex (L1–L2). | It is usually lost in testicular torsion.
+ ne: Obturator nerve | Obturator nerve | n-obturator-nerve | .2 .85
y2-210-57 | Pain from an ovary can be felt in the skin supplied by the pinned nerve. Where is that skin? | medial thigh / inner thigh / medial + thigh | The medial side of the thigh. | The nerve runs down the side wall of the pelvis, close to the ovary, then through the obturator foramen.
+ ne: Femoral nerve | Femoral nerve | n-femoral-nerve
a-125-6 | Name the roots of the pinned nerve. | 2 + 4 | L2, L3 and L4. | The obturator nerve has the same roots, but from the anterior divisions.

= caecum | Right iliac fossa, from the front | abdomen | 0 0 | fv .06
whole: sk: @trunk
frame: vi: Vermiform appendix; va: Ileocolic artery, Appendicular artery
show: sk: Hip bone>, Sacrum, Vertebra L5, Vertebra L4, Vertebra L3; vi: Ascending colon, Vermiform appendix, Free taenia, Omental taenia, Mesocolic taenia; va: Ileocolic artery, Appendicular artery, Right colic artery, Colic branch of ileocolic artery, Superior mesenteric artery
+ vi: Vermiform appendix | Appendix
y2-206-33 | Pain from the pinned organ starts centrally, then moves to the right iliac fossa. Name the structure that is irritated when it moves. | parietal / peritoneum | The parietal peritoneum. | Early visceral pain travels with sympathetic fibres to T10; the parietal peritoneum has precise somatic nerves.
y2-206-33 | Name the commonest position of the pinned organ. | retrocaecal / retrocecal / behind the caecum / behind | Retrocaecal. | Its base is constant, where the three taeniae coli meet: McBurney's point.
+ vi: Omental taenia | Taenia coli | | .3 .4
a-102-5 | Name the layer of the bowel wall that forms the pinned structure. | longitudinal / outer muscle | The outer longitudinal muscle. | Taeniae, haustra and omental appendices tell large bowel from small. The taeniae end at the rectum.

# ---------------------------------------------------------------- PELVIS
= pelvis-male | Male pelvis, cut in the midline, seen from the right | pelvis | -90 0 |
whole: sk: @hipl
frame: vi: Urinary bladder, Prostate, Glans penis, Corpus spongiosum of penis, Seminal gland; sk: Sacrum
show: sk: Hip bone, Sacrum, Coccyx, Vertebra L5; jo: Pubic symphysis; vi: Urinary bladder, Prostate, Urethra, Seminal gland, Ductus deferens, Corpus cavernosum of penis, Corpus spongiosum of penis, Glans penis, Testis, Epididymis, Sigmoid colon, Ureter, Ejaculatory duct
cut: -1 0 0 0
+ vi: Urinary bladder | Urinary bladder
a-111-6 | Name the nerves that make the pinned organ contract, with their roots. | pelvic splanchnic / parasympath + 2 + 4 | The pelvic splanchnic (parasympathetic) nerves, S2–S4. | Sympathetic fibres (T11–L2) relax the wall and close the internal sphincter; the pudendal nerve closes the external one.
+ vi: Prostate | Prostate
a-141-14 | Name the zone of the pinned organ where most cancers start, and how it is examined. | peripheral + rect / finger / dre / pr | The peripheral zone; it can be felt through the rectum. | Benign enlargement is in the transition zone and squeezes the urethra.
a-141-13 | Cancer of the pinned organ often spreads to the spine. Name the route. | venous / vein / batson | The vertebral venous plexus (Batson's veins). | The veins have no valves, so blood can flow either way.
+ vi: Corpus spongiosum of penis | Corpus spongiosum
a-141-17 | Name the structure that runs through the pinned tissue. | urethra | The spongy (penile) urethra. | This tissue stays softer than the corpora cavernosa in erection, so the urethra is not squashed.
+ vi: Corpus cavernosum of penis | Corpus cavernosum
a-141-15 | Name the nerves that cause the pinned tissue to fill with blood. | pelvic splanchnic / parasympath / cavernous | The pelvic splanchnic (parasympathetic) nerves, S2–S4, through the cavernous nerves. | Point and Shoot: Parasympathetic for erection, Sympathetic for emission.

= bladder-back | Bladder and prostate, from behind | pelvis | 180 5 |
whole: sk: @hips
frame: vi: Urinary bladder, Prostate, Seminal gland!
show: vi: Urinary bladder, Prostate, Seminal gland!, Ductus deferens!, Ureter!, Urethra
+ vi: Seminal gland | Seminal vesicle
a-141-2 | Name the substance made by the pinned organ that gives sperm their energy. | fructose | Fructose. | It produces about 60 to 70% of the volume of semen.
a-141-2 | Name the duct formed when the duct of the pinned organ joins the ductus deferens. | ejaculat | The ejaculatory duct. | It opens into the prostatic urethra.
+ vi: Ductus deferens | Ductus (vas) deferens
a-141-16 | Name the structure that crosses under the pinned duct just before it enters the bladder. | ureter | The ureter. | Water under the bridge. In the female the uterine artery crosses over the ureter in the same way.
a-141-8 | The pinned structure is cut in a vasectomy. Name the passage through the abdominal wall that it follows from the scrotum. | inguinal | The inguinal canal, in the spermatic cord. | Its thick muscular wall feels like whipcord.

= testis | Contents of the scrotum, from the front | pelvis | 10 0 | fv .06
whole: sk: @hips
frame: vi: Testis, Epididymis; mu: Inguinal ligament
show: sk: Hip bone, Hip bone>, Femur; jo: Pubic symphysis; mu: Inguinal ligament; vi: Testis, Epididymis, Ductus deferens; va: Left testicular artery, Left testicular vein, External iliac artery, External iliac vein, Femoral artery, Femoral vein, Inferior epigastric artery
+ vi: Testis | Testis
a-141-11 | Cancer of the pinned organ spreads first to which lymph nodes? | para aortic / paraaortic / aortic / lumbar | The para-aortic (lumbar) nodes. | The testis developed on the posterior abdominal wall. Skin of the scrotum drains to the superficial inguinal nodes.
a-141-11 | Name the vessel that gives rise to the artery of the pinned organ, and its level. | aort + 2 / l2 | The abdominal aorta, at L2. | Twisting of the cord cuts off this artery, so torsion needs surgery within about 6 hours.
+ va: Inferior epigastric artery | Inferior epigastric artery | a-inferior-epigastric-artery | .2 .2
a-141-8 | A hernia comes through the abdominal wall medial to the pinned vessel. Name the type of hernia. | direct | A direct inguinal hernia. | An indirect hernia enters the deep ring, lateral to the vessel.

= pelvic-floor | Pelvic floor, from above | pelvis | 0 65 |
frame: mu: Coccygeus muscle!, Iliococcygeus muscle!, Obturator internus!; sk: Sacrum
show: sk: @pelvis; jo: Pubic symphysis; mu: Coccygeus muscle!, Iliococcygeus muscle!, Pubococcygeus muscle!, Pubo-analis muscle!, Obturator internus!, Piriformis muscle!, External anal sphincter!
+ mu: Iliococcygeus muscle | Levator ani (iliococcygeus) | m-levator-ani | .4 .6
y2-212-39 | Name two problems that may follow if the pinned muscle is torn in childbirth. | prolapse + incontinen / leak | Prolapse of the pelvic organs, and urinary or faecal incontinence. | It holds up the pelvic organs and tightens when you cough or lift.
y2-212-37 | Name the spinal roots that supply the pinned muscle. | 4 / 3 / s4 | S4 (S3–S4), with a branch of the pudendal nerve. | S2, 3, 4 keeps the pee and poo off the floor.
+ mu: Obturator internus | Obturator internus | m-obturator-internus
y2-206-34 | Name the fat-filled space between the pinned muscle and the anal canal, where abscesses form. | ischio | The ischio-anal (ischiorectal) fossa. | The pudendal canal runs in its side wall, on the fascia of this muscle.

= anal-region | Pelvic floor, from below | pelvis | 180 -65 |
whole: sk: @hips
frame: mu: External anal sphincter!, Coccygeus muscle!; sk: Coccyx, Hip bone!
show: sk: @pelvis, Femur!; jo: Pubic symphysis, Sacrotuberous ligament>; mu: Coccygeus muscle!, Iliococcygeus muscle!, Pubococcygeus muscle!, Pubo-analis muscle!, External anal sphincter!, Obturator internus!, Gluteus maximus muscle>
+ mu: Coccygeus muscle | Coccygeus | m-coccygeus
y2-212-37 | Name the ligament that lies directly behind the pinned muscle, with the same attachments. | sacrospinous | The sacrospinous ligament. | Both run from the ischial spine to the sacrum and coccyx.
+ mu: External anal sphincter | External anal sphincter
y2-206-37 | Name the nerve that lets you tighten the pinned muscle on purpose. | pudendal / inferior rectal / inferior anal | The pudendal nerve (inferior rectal branch, S2–S4). | The internal sphincter is smooth muscle, and works without voluntary control.
y2-206-37 | In cauda equina syndrome the pinned muscle is weak. Name the area of skin you would test. | perian / perine / saddle / anus | The perianal (saddle) area, S3–S5. | Loss of anal tone with saddle numbness is an emergency: get an urgent MRI.

= pelvic-arteries | Arteries of the pelvis, left half, seen from the midline | pelvis | -80 5 | fv .06
whole: sk: @hipl
frame: va: Internal iliac artery, Obturator artery, Superior gluteal artery, Internal pudendal artery, Inferior gluteal artery
show: sk: Hip bone, Sacrum, Coccyx, Vertebra L5, Vertebra L4; va: Common iliac artery, Internal iliac artery, External iliac artery, Anterior division of internal iliac artery, Posterior division of internal iliac artery, Obturator artery, Superior gluteal artery, Inferior gluteal artery, Internal pudendal artery, Iliolumbar artery; mu: Piriformis muscle, Obturator internus
cut: [sk] -1 0 0 1
+ va: Internal iliac artery | Internal iliac artery | a-internal-iliac-artery
y2-212-41 | Name the artery to the uterus that comes from the pinned vessel, and the tube that passes beneath it. | uterine + ureter | The uterine artery; the ureter passes under it. | The ureter is at risk when the artery is tied in a hysterectomy.
+ va: Internal pudendal artery | Internal pudendal artery | a-internal-pudendal-artery | .3 .75
y2-212-36 | Name the region of the body supplied by the pinned vessel, and the nerve that runs with it. | perineum / perineal / genital / penis / clitoris + pudendal | The perineum (and external genitalia); the pudendal nerve. | They run together in the pudendal canal.
+ va: External iliac artery | External iliac artery | a-external-iliac-artery
y2-210-62 | Name what the pinned vessel becomes, and the landmark where it changes. | femoral + inguinal | The femoral artery, at the inguinal ligament. | It gives the inferior epigastric artery just above the ligament.

# Female pelvis and breast: Human Reference Atlas models. Its anterior and posterior uterine wall labels look swapped, so they are not used.
= uterus-front | Female pelvic organs, from the front | pelvis | 0 20 | fv .02
whole: hf: @hfbones
frame: hf: ovary!, cervix, fundus of uterus, cervicovaginal junction, fimbria of uterine tube!
show: hf: fundus of uterus, body of uterus, lower uterine segment, cornua, cervix, cervicovaginal junction, isthmus of fallopian tube!, ampulla of uterine tube!, uterine tube infundibulum!, fimbria of uterine tube!, ovary!, uterine artery!
+ hf: fundus of uterus | Fundus of the uterus
a-114-4 | Name the main group of lymph nodes that drains the pinned part. | para aortic / paraaortic / aortic / lumbar | The para-aortic (lumbar) nodes. | The lymphatics follow the ovarian vessels. A few follow the round ligament to the superficial inguinal nodes.
a-114-7 | At about how many weeks of pregnancy can the pinned part be felt at the umbilicus? | 20 / twenty | About 20 weeks. | It reaches the pubic symphysis at about 12 weeks and the xiphisternum at about 36.
+ hf: fimbria of uterine tube | Fimbriae of the uterine tube
a-114-3 | What does the pinned part do at ovulation? | catch / sweep / collect / pick / captur / receiv / guide / draw / grab | It catches the oocyte and sweeps it into the tube. | The tube is open to the peritoneal cavity here, so an infection can spread from the vagina to the peritoneum.
+ hf: cornua | Uterine horn (cornu) | | .98 .4
a-114-5 | Name the ligament that starts near the pinned point and runs through the inguinal canal, and the place where it ends. | round + labi / majora | The round ligament of the uterus; the labium majus. | It is a remnant of the gubernaculum, and helps to keep the uterus tilted forwards.
+ hf: uterine artery | Uterine artery | a-uterine-artery
y2-212-41 | Name the artery that gives rise to the pinned vessel, and the artery it joins at the upper corner of the uterus. | internal iliac + ovarian | The internal iliac artery (anterior division); the ovarian artery. | It climbs the side of the uterus in the broad ligament to reach that join, which is not shown on this model.
+ hf: ampulla of uterine tube> | Ampulla of the uterine tube | | .05 .3
y2-212-44 | A pregnancy in the pinned part ruptures. Name the lowest pouch of the peritoneal cavity, where the blood collects. | douglas / rectouterine / recto uterine | The rectouterine pouch (pouch of Douglas). | Free fluid there can be seen on a transvaginal ultrasound. The pinned part is the most common site of an ectopic pregnancy.
a-114-4 | Name the two arteries that supply the pinned structure. | ovarian + uterine | The ovarian and uterine arteries. | They join in the mesosalpinx, the part of the broad ligament that holds the tube.

= uterus-back | Female pelvic organs, from behind | pelvis | 180 15 | fv .02
whole: hf: @hfbones
frame: hf: ovary!, cervix, fundus of uterus, cervicovaginal junction, fimbria of uterine tube!
show: hf: fundus of uterus, body of uterus, lower uterine segment, cornua, cervix, cervicovaginal junction, isthmus of fallopian tube!, ampulla of uterine tube!, uterine tube infundibulum!, fimbria of uterine tube!, ovary!, uterine artery!, uterine vein!, ureter!
+ hf: ovary | Left ovary
y2-212-41 | The pinned organ is the patient's left one. Name the vein that its own vein drains into. | renal | The left renal vein. | The right one drains straight into the inferior vena cava.
y2-212-41 | Name the ligament that is tied to control bleeding when the pinned organ is removed. | suspensory / infundibulopelvic | The suspensory (infundibulopelvic) ligament. | It carries the ovarian vessels. The ureter is close by at the pelvic brim.
a-114-3 | Disease of the pinned organ can cause pain in the inner thigh. Name the nerve that runs next to it. | obturator | The obturator nerve. | It lies on the side wall of the pelvis, just lateral to the ovarian fossa.
+ hf: ureter> | Ureter | | .75 .85
y2-212-41 | The pinned tube was damaged during a hysterectomy. Name the vessel that was being tied. | uterine | The uterine artery. | The artery crosses over the ureter about 2 cm to the side of the cervix: water under the bridge.
+ hf: cervix | Cervix
a-114-7 | Name the zone of the pinned part where cancer starts, and the infection that causes it. | transformation / squamocolumnar + hpv / papilloma | The transformation zone; human papillomavirus (HPV). | This is where the columnar lining of the canal meets squamous epithelium. NHS screening looks for high-risk HPV first.
a-114-4 | Name one group of lymph nodes that drains the pinned part. | iliac / sacral | The internal iliac, external iliac or sacral nodes. | The ovaries and the top of the uterus drain to the para-aortic nodes instead.

= pelvis-female | Female pelvis, cut in the midline, seen from the right | pelvis | -90 0 | cap 1 back 1.2
whole: hf: @hfbones
frame: hf: fundus of urinary bladder base, rectum, coccyx, fundus of uterus, pubis compact bone
show: hf: ilium compact bone, pubis compact bone, ischium compact bone, sacrum, coccyx, fundus of uterus, body of uterus, lower uterine segment, cervix, cervicovaginal junction, ovary, ampulla of uterine tube, isthmus of fallopian tube, uterine tube infundibulum, fimbria of uterine tube, /bladder/, rectum, ureter
cut: -1 0 0 1.08
+ hf: /^fundus of urinary bladder/ | Urinary bladder | | .5 .42
y2-212-44 | Name the peritoneal pouch between the pinned organ and the organ just behind it. | vesicouterine / vesico uterine / uterovesical | The vesicouterine pouch. | It is opened at caesarean section, so that the pinned organ can be pushed down out of the way.
a-111-5 | The pinned organ is full when it is hit, and urine leaks into the peritoneal cavity. Name the part that has torn. | dome / top / superior / upper / roof | The dome (superior surface). | It is the only part covered by peritoneum. A pelvic fracture usually tears it lower down, and the urine leaks outside the peritoneum.
a-111-7 | Why do infections reach the pinned organ more often in women than in men? | short | The female urethra is short (about 4 cm). | It also opens close to the vagina and anus.
+ hf: rectum | Rectum | | .4 .5
y2-212-40 | Childbirth weakens the wall between the vagina and the pinned organ. Name the type of prolapse that follows. | rectocele | A rectocele. | Damage to the perineal body makes it more likely. A cystocele is the same problem at the front, with the bladder.
+ hf: lower uterine segment | Lower uterine segment
a-114-7 | Name the operation in which the pinned part is cut, and one reason for choosing this part. | caesar / c section / csection / lscs + thin / vascular / blood / bleed / heal / scar | Caesarean section; it is thin and has less blood flow. | It forms from the isthmus in the third trimester.
+ hf: cervicovaginal junction | Posterior fornix (top of the vagina) | | part .1 .5
a-114-7 | A finger pressing on the pinned wall causes pain when there is pus just behind it. Name the space that holds the pus. | douglas / rectouterine / recto uterine | The rectouterine pouch (pouch of Douglas). | The posterior fornix is the deepest one, and only a thin wall separates it from the pouch.
a-114-8 | Name the lymph nodes that drain the pinned part, and those that drain the lower end of the same organ. | iliac + inguinal | The internal and external iliac nodes; the superficial inguinal nodes. | The change is at about the level of the hymen.

= pelvis-female-bones | Bony pelvis of a woman, from the front | pelvis | 0 -5 |
frame: hf: /compact bone/
show: hf: /compact bone/, sacrum, coccyx
+ hf: sacrum | Sacrum
y2-212-35 | Compared with a man's, name two differences in the shape of the pinned bone. | 2 of: short / wide, broad / less curv, flat, straight | It is shorter, wider and less curved. | This gives a wide, shallow pelvic cavity for childbirth.
+ hf: pubis compact bone | Pubis | | .3 .75
y2-212-35 | The pinned bone and its partner form an arch. Give its usual angle in a woman, and in a man. | 80 / 85 / 90 / 100 + 50 / 55 / 60 | At least 80 to 90° in a woman; about 50 to 60° in a man. | The wide arch is U-shaped, and the narrow one is V-shaped.
+ hf: ischium compact bone> | Ischial tuberosity | | part .4 .95
y2-212-35 | The pinned landmark and the same one on the other side are further apart in women than in men. Which part of the birth canal does this widen? | outlet | The pelvic outlet. | The ischial spines also point inwards less, so the space between them is wider. | was: In a woman the pinned part is further from its partner than in a man. Which part of the birth canal does this widen?

= bladder-open | Inside of the female bladder, front part cut away | pelvis | 0 25 |
whole: [uncut] hf: @hfbones
frame: hf: fundus of urinary bladder base, urinary bladder neck smooth muscle, ureteral orifice!
show: hf: fundus of urinary bladder base, trigone of urinary bladder, urinary bladder neck smooth muscle, ureteral orifice!, ureter!
cut: 0 0 1 -3.6
+ hf: trigone of urinary bladder | Trigone
a-111-5 | Name the openings at the three corners of the pinned area. | ureter + urethra | The two ureteric orifices and the internal urethral orifice. | This area is smooth and does not stretch. The rest of the lining is folded when the bladder is empty.
+ hf: ureteral orifice | Ureteric orifice
a-111-4 | What stops urine flowing back through the pinned opening when the bladder contracts? | oblique / flap / valve / slant / angle / compress / wall | The tube runs obliquely through the bladder wall, so it is squeezed shut like a flap valve. | A short or straight tunnel lets urine flow back (vesicoureteric reflux), which can lead to kidney infections. | was: What stops urine flowing back through the pinned opening when the organ squeezes?
+ hf: urinary bladder neck smooth muscle | Bladder neck
a-111-7 | After a vaginal birth, a woman leaks urine when she coughs. Name the muscle group that should support the tube below the pinned part. | pelvic floor / levator / pelvic diaphragm | The pelvic floor (levator ani). | This is stress incontinence. The external urethral sphincter and the pelvic floor work together to keep the urethra closed.

= pelvis-female-above | Female pelvis, from above and in front | pelvis | 0 55 | fv .02
whole: hf: @hfbones
frame: hf: ovary!, fundus of urinary bladder dome, cervicovaginal junction, uterine tube infundibulum!
show: hf: /compact bone/, sacrum, coccyx, fundus of uterus, body of uterus, lower uterine segment, cornua, cervix, cervicovaginal junction, isthmus of fallopian tube!, ampulla of uterine tube!, uterine tube infundibulum!, fimbria of uterine tube!, ovary!, uterine artery!, uterine vein!, ureter!, /bladder/, rectum
+ hf: /^(body|fundus) of uterus$/ | Uterus
a-114-6 | Name the muscle that supports the pinned organ from below, and the main ligament that holds its neck at each side. | levator / pelvic floor + cardinal / transverse cervical | Levator ani; the cardinal (transverse cervical) ligament. | The round and broad ligaments give little support.
a-114-3 | Name the two terms for the usual position of the pinned organ. | antevert + anteflex | Anteverted (tilted forwards on the vagina) and anteflexed (bent forwards on the cervix). | It is retroverted in about 1 in 5 women, which is a normal variant.
+ hf: uterine vein | Uterine vein | | .5 .7
y2-212-41 | Name the vein that the pinned vessel drains into. | internal iliac | The internal iliac vein. | The veins of the ovary go elsewhere: to the inferior vena cava on the right and the left renal vein on the left.

# ---------------------------------------------------------------- HEAD AND NECK
= face | Face, from the left and front | head | 40 0 | w 640 h 800 fn .05 fv .03
whole: sk: @head
frame: sk: Mandible, Frontal bone, Zygomatic bone
show: sk: @skull, Mandible, @teeth; mu: Frontalis muscle, Orbital part of orbicularis oculi, Palpebral part of orbicularis oculi, Orbicularis oris muscle!, Zygomaticus major muscle, Zygomaticus minor muscle, Levator labii superioris, Levator nasolabialis, Depressor anguli oris, Depressor labii inferioris, Mentalis muscle, Bucinator, Nasalis muscle, Superficial part of masseter, Deep part of masseter, Temporalis muscle; va: Facial vein; ne: Sclera, Cornea, Iris
+ mu: Orbital part of orbicularis oculi | Orbicularis oculi | m-orbicularis-oculi
y2-219-29 | The nerve to the pinned muscle fails. Name the danger to the eye. | cornea / kerat / dry / exposure / ulcer | The eye cannot close, so the cornea dries and ulcerates (exposure keratitis). | Use eye drops and tape the eye shut at night in Bell's palsy.
y2-219-30 | Name the two branches of the nerve that supply the pinned muscle. | temporal + zygomatic | The temporal and zygomatic branches of the facial nerve. | It is a sphincter. Levator palpebrae superioris (oculomotor nerve) opens the lid.
+ mu: Frontalis muscle | Frontalis (occipitofrontalis) | m-occipitofrontalis
y2-219-29 | The pinned muscle still works on both sides, but the lower face droops on one side. Where is the lesion? | upper motor / umn / stroke / cortex / cortical / brain / supranuclear | An upper motor neurone lesion, such as a stroke, on the opposite side. | The upper face has a nerve supply from both sides of the cortex. A lower motor neurone lesion paralyses the whole half of the face.
+ mu: Bucinator | Buccinator | m-buccinator
y2-219-30 | Name the job of the pinned muscle when chewing, and the nerve that supplies it. | food / cheek / teeth / press + facial / vii / 7 | It presses the cheek against the teeth to keep food between them; the facial nerve (VII). | It is not a muscle of mastication. The buccal nerve (V3) only gives feeling to the cheek here.
+ mu: Orbicularis oris muscle | Orbicularis oris | m-orbicularis-oris
y2-219-29 | Name two everyday problems if the pinned muscle is weak. | 2 of: drool, dribbl, leak / speech, speak, talk / whistl / drink, straw / eat, food / kiss / close the lips, seal the lips | Drooling and unclear speech (also trouble drinking or whistling). | It is supplied by the buccal and marginal mandibular branches of the facial nerve.
+ va: Facial vein | Facial vein | | .4 .3
y2-219-34 | Infection spreads along the pinned vessel from a spot on the upper lip. Name the venous sinus at risk. | cavernous | The cavernous sinus, through the ophthalmic veins and pterygoid plexus. | The connecting veins let blood flow either way. This is the danger area of the face.

= parotid | Side of the face | head | 90 0 | fn .05 fv .04
whole: sk: @head
frame: sk: Mandible, Zygomatic bone; mu: Superficial part of masseter; vi: Parotid gland
show: sk: @skull, Mandible, @teeth; mu: Superficial part of masseter, Deep part of masseter, Temporalis muscle, Bucinator, Zygomaticus major muscle, Orbicularis oris muscle!, Orbital part of orbicularis oculi, Sternocleidomastoid muscle; vi: Parotid gland, Parotid duct, Submandibular gland; va: Superficial temporal artery, External carotid artery, Facial artery, Frontal branch of superficial temporal artery
+ vi: Parotid gland | Parotid gland
y2-204-29 | Name the three structures that run through the pinned gland, from superficial to deep. | facial nerve + retromandibular + external carotid | The facial nerve, the retromandibular vein and the external carotid artery. | A cancer here can cause a facial palsy. A benign tumour rarely does.
y2-204-34 | Name the ganglion where the secretomotor fibres to the pinned gland synapse, and the cranial nerve they start in. | otic + glossopharyngeal / ix / 9 | The otic ganglion; the glossopharyngeal nerve (IX). | They reach the gland with the auriculotemporal nerve.
+ vi: Parotid duct | Parotid duct | | .5 .3
y2-204-27 | Name the muscle that the pinned structure pierces, and the tooth opposite its opening. | buccinator + molar | The buccinator; the upper second molar. | You can feel it by rolling a finger across a clenched masseter.
+ mu: Superficial part of masseter | Masseter | m-masseter
a-136-10 | N | mandibular / v3 / masseteric / trigeminal | The mandibular nerve (V3), by its masseteric branch. | All four muscles of mastication are supplied by V3. The muscles of facial expression are supplied by VII.
a-136-10 | X | clos / elevat / raise / lift / bite / clench | Closing the jaw (it raises the mandible). | Feel it by clenching the teeth. The parotid duct crosses it.
+ mu: Temporalis muscle | Temporalis | m-temporalis
a-136-8 | Name the movement made by the back (horizontal) fibres of the pinned muscle. | retract / retrud / pull back / backward | Retraction (retrusion) of the mandible. | The front, vertical fibres close the jaw.
+ va: Superficial temporal artery | Superficial temporal artery | a-superficial-temporal-artery | .3 .15
a-136-6 | A 74-year-old has a tender, thick pinned vessel. Name the complication you must prevent. | blind / vision / visual / sight | Blindness. | Giant cell arteritis: give high-dose prednisolone at once if suspected, before the biopsy.
+ va: Facial artery | Facial artery | a-facial-artery
y2-219-33 | Name the vessel that gives rise to the pinned artery, and the place where its pulse is felt. | external carotid + mandible / jaw / masseter | The external carotid artery; at the lower border of the mandible, just in front of masseter. | It ends as the angular artery at the inner corner of the eye.

= infratemporal | Infratemporal fossa, from the left, mandible and zygomatic arch removed | head | 85 -5 | fn .06 fv .04
whole: sk: @head
frame: mu: Medial pterygoid muscle, Inferior head of lateral pterygoid muscle, Superior head of lateral pterygoid muscle; ne: Inferior alveolar nerve
show: sk: /^(Parietal|Temporal|Palatine) bone\.[lr]$/, Maxilla, Sphenoid bone, Occipital bone, Frontal bone; mu: Medial pterygoid muscle, Inferior head of lateral pterygoid muscle, Superior head of lateral pterygoid muscle, Bucinator; ne: Lingual nerve, Inferior alveolar nerve, Buccal nerve, Chorda tympani; va: Maxillary artery, Middle meningeal artery, External carotid artery, Inferior alveolar artery
+ mu: Inferior head of lateral pterygoid muscle | Lateral pterygoid | m-lateral-pterygoid
a-136-8 | X | open / protru / protrac / forward / side to side | Opening the jaw, and pushing the mandible forwards. | It is the only muscle of mastication that opens the jaw. If V3 is damaged, the jaw deviates to the weak side.
a-136-9 | The jaw dislocates forwards. The pinned muscle then holds the condyle in front of which bony landmark? | articular / eminence / tubercle | The articular eminence (tubercle) of the temporal bone. | To reduce it, press down on the molars and then backwards. | was: In front dislocation of the jaw, the pinned muscle holds the condyle in front of which bony landmark?
+ mu: Medial pterygoid muscle | Medial pterygoid | m-medial-pterygoid
a-136-10 | N | mandibular / v3 / trigeminal | The mandibular nerve (V3). | It mirrors masseter on the inner side of the jaw. Its nerve also sends fibres to tensor tympani and tensor veli palatini.
+ ne: Inferior alveolar nerve | Inferior alveolar nerve | | .85 .35
a-136-15 | A dentist numbs the pinned nerve. Name the foramen it is about to enter, and the skin that goes numb. | mandibular + lip / chin | The mandibular foramen; the lower lip and chin (as well as the lower teeth). | It leaves as the mental nerve through the mental foramen.
+ ne: Lingual nerve | Lingual nerve
y2-204-32 | Name the nerve that joins the pinned nerve to bring taste fibres, and the part of the tongue they supply. | chorda tympani + anterior / front | The chorda tympani (a branch of VII); the anterior two-thirds. | The pinned nerve itself (V3) carries touch, pain and temperature.
+ va: Maxillary artery | Maxillary artery | a-maxillary-artery
y2-219-39 | Name the branch of the pinned vessel that enters the skull, and the foramen it uses. | middle meningeal + spinosum | The middle meningeal artery, through the foramen spinosum. | Other branches are the inferior alveolar and sphenopalatine arteries. The last is the main source of posterior nosebleeds.

= skull-side | Skull, from the left | head | 90 0 |
frame: sk: @skull, Mandible
show: sk: @skull, Mandible, @teeth
+ lb: Mastoid process | Mastoid process
y2-208-29 | Name the nerve that leaves the skull just in front of the pinned landmark, and the foramen. | facial / vii / 7 + stylomastoid | The facial nerve; the stylomastoid foramen. | The process is small in babies, so forceps can injure the nerve.
a-127-13 | Name the large neck muscle attached to the pinned landmark, and what it does acting alone. | sternocleidomastoid / scm + opposite / rotat / turn | Sternocleidomastoid; it turns the face to the opposite side. | It also bends the neck to its own side.
+ lb: Mental foramen | Mental foramen
a-136-14 | Name the nerve that comes out of the pinned opening, and the nerve it branches from. | mental + inferior alveolar / mandibular / v3 | The mental nerve, from the inferior alveolar nerve (V3). | It supplies the skin of the chin and lower lip.
+ lb: Sphenoidal angle of parietal bone | Pterion
y2-209-32 | A blow breaks the bone at the pinned point. Name the artery that tears, and the type of bleed. | middle meningeal + extradural / epidural | The middle meningeal artery; an extradural haematoma. | On CT it is lens-shaped and does not cross sutures. A lucid interval is typical. The artery comes from the maxillary artery, through the foramen spinosum.
+ lb: Styloid process of temporal bone | Styloid process | | 5 -16
a-139-15 | Name two of the three muscles that arise from the pinned landmark. | 2 of: stylohyoid / styloglossus / stylopharyngeus | Stylohyoid, styloglossus and stylopharyngeus. | Each has a different nerve: VII, XII and IX.

= skull-inside | Floor of the skull, from above and behind | head | 180 68 | w 640 h 800
frame: sk: Occipital bone, Frontal bone, Temporal bone!
show: sk: /^(Temporal|Parietal|Zygomatic) bone\.[lr]$/, Frontal bone, Occipital bone, Sphenoid bone, Ethmoid bone
cut: 0 1 0 161.5
+ lb: Foramen ovale | Foramen ovale
a-136-14 | Name the nerve that passes through the pinned opening, and the muscles that become weak if it is cut. | mandibular / v3 + mastication / chew / masseter / pterygoid / temporalis | The mandibular nerve (V3); the muscles of mastication. | The jaw swings towards the weak side when it opens.
+ lb: Foramen spinosum | Foramen spinosum
a-136-14 | Name the vessel that passes through the pinned opening, and the layer it supplies. | middle meningeal + dura / mening | The middle meningeal artery; the dura mater. | It then grooves the inner surface of the temporal and parietal bones.
+ lb: Foramen rotundum | Foramen rotundum | | 3 13
a-136-14 | A tumour fills the pinned opening. Which strip of the face goes numb? | cheek / upper lip / maxill / lower eyelid / midface / middle | The cheek, with the lower eyelid, side of the nose, upper lip and upper teeth. | The maxillary nerve (V2) passes through it to the pterygopalatine fossa.
+ lb: Optic canal | Optic canal | | -9 9
a-142-6 | Name the two structures that pass through the pinned opening. | optic nerve / optic + ophthalmic artery / ophthalmic | The optic nerve and the ophthalmic artery. | The nerves that move the eye use the superior orbital fissure instead.
+ lb: Hypoglossal canal | Hypoglossal canal | | -8 11
a-136-14 | The nerve in the pinned opening is damaged. Which way does the tongue point when it is put out? | same / side of the lesion / towards / toward / ipsilateral / weak | Towards the side of the lesion. | The healthy genioglossus pushes the tongue across to the weak side.
+ lb: Hypophysial fossa | Hypophysial fossa (sella turcica)
a-126-3 | Name the air sinus just below the pinned landmark that gives surgeons a route to the gland. | sphenoid | The sphenoidal sinus. | Transsphenoidal surgery goes through the nose. The cavernous sinuses lie on each side.

= orbit-side | Eye muscles, from the left, side wall of the orbit removed | head | 80 10 | fn .04 zoom .75
whole: [uncut] sk: @head
frame: mu: Lateral rectus muscle, Superior rectus muscle, Inferior rectus muscle; ne: Sclera
show: sk: Frontal bone, Sphenoid bone, Ethmoid bone, Nasal bone, Lacrimal bone; mu: Lateral rectus muscle, Superior rectus muscle, Inferior rectus muscle, Medial rectus muscle, Superior oblique muscle, Inferior oblique muscle, Levator palpebrae superioris, Common tendinous ring; ne: Sclera, Cornea, Iris, Optic nerve (II)
cut: [sk] -1 0 0 -2.6
+ mu: Lateral rectus muscle | Lateral rectus | m-lateral-rectus
a-142-7 | The nerve to the pinned muscle fails. Describe the position of the eye and the type of double vision. | medial / inward / adduct / convergent / esotrop + horizontal / side | The eye turns inwards, with side-by-side (horizontal) double vision, worse on looking to that side. | The abducens nerve has a long course, so raised intracranial pressure can stretch it: a false localising sign.
+ mu: Inferior oblique muscle | Inferior oblique | m-inferior-oblique
a-142-3 | N | oculomotor / iii / third / 3 | The oculomotor nerve (III), inferior division. | LR6 SO4, all the rest 3: lateral rectus by VI, superior oblique by IV, the others by III.
a-142-3 | Name the position in which the pinned muscle is the main elevator of the eye. | adduct / inward / medial / towards the nose | When the eye is turned in (adducted). | It also rotates the eye outwards (extorsion).
+ mu: Levator palpebrae superioris | Levator palpebrae superioris | m-levator-palpebrae-superioris
a-142-7 | The lid droops slightly and the pupil is small. Name the nerve pathway to the smooth muscle under the pinned muscle that has failed. | sympath | The sympathetic pathway (Horner's syndrome). | A third nerve palsy gives a full ptosis, with a large pupil and an eye turned down and out.
+ mu: Inferior rectus muscle | Inferior rectus | m-inferior-rectus
a-142-1 | A blow to the eye traps the pinned muscle in a fracture. Name the bone that has broken, and the movement that is lost. | maxilla / floor + up / elevat | The maxilla (floor of the orbit); looking up. | A blowout fracture. The infra-orbital nerve may also be hurt, so the cheek goes numb.

= orbit-above | Left orbit, from above, roof and superior rectus removed | head | 180 80 | fn .04 fv .04 zoom .8
whole: sk: @head
frame: mu: Lateral rectus muscle, Medial rectus muscle; ne: Sclera, Lacrimal gland
show: sk: Frontal bone, Maxilla, Sphenoid bone, Ethmoid bone, Nasal bone!, Lacrimal bone, Zygomatic bone, Temporal bone; mu: Lateral rectus muscle, Inferior rectus muscle, Medial rectus muscle, Superior oblique muscle, Trochlea of superior oblique muscle, Common tendinous ring; ne: Sclera, Cornea, Optic nerve (II), Lacrimal gland
cut: [sk] 0 1 0 160.6
+ mu: Superior oblique muscle | Superior oblique | m-superior-oblique
a-142-7 | A patient sees double when walking downstairs. The nerve to the pinned muscle has failed. Name the nerve, and the way they tilt the head. | trochlear / iv / 4 + away / opposite | The trochlear nerve (IV); they tilt the head away from the affected side. | The muscle turns the eye down when it is adducted, and rotates it inwards.
+ mu: Medial rectus muscle | Medial rectus | m-medial-rectus
a-142-3 | N | oculomotor / iii / third / 3 | The oculomotor nerve (III), inferior division. | It turns the eye inwards. In a third nerve palsy the eye rests down and out.
+ ne: Lacrimal gland | Lacrimal gland
a-142-4 | Name the cranial nerve whose parasympathetic fibres make the pinned gland secrete, and the ganglion where they synapse. | facial / vii / 7 + pterygopalatine | The facial nerve (VII); the pterygopalatine ganglion. | They reach the gland with branches of V2 and V1.
+ ne: Optic nerve (II) | Optic nerve | | .3 .3
a-142-5 | Name the coverings that surround the pinned nerve, and explain why the disc swells in raised intracranial pressure. | mening / dura + csf / cerebrospinal / subarachnoid / pressure | The meninges; the subarachnoid space, with its cerebrospinal fluid, runs along the nerve to the eye. | The nerve is part of the central nervous system, so it is affected in multiple sclerosis and does not regrow.

= neck-front | Front of the neck | head | 15 5 | fv .03
whole: sk: @neck | sk: Frontal bone, Parietal bone!, Zygomatic bone!, Maxilla!, Nasal bone!, Sphenoid bone, Ethmoid bone, Lacrimal bone!, Vomer, /^Upper .*(incisor|canine|premolar|molar tooth)\.[lr]$/
frame: sk: Mandible, Manubrium of sternum, Hyoid bone
show: sk: Mandible, Hyoid bone, Thyroid cartilage, Cricoid cartilage, Manubrium of sternum, Clavicle!, First rib!, @cspine, /^(Temporal|Parietal) bone\.[lr]$/, Occipital bone; mu: Sternocleidomastoid muscle>, Sternohyoid muscle, Omohyoid muscle, Thyrohyoid muscle, Sternothyroid muscle, Anterior belly of digastric muscle, Posterior belly of digastric muscle, Intermediate tendon of digastric muscle, Stylohyoid muscle, Mylohyoid muscle!; vi: Trachea, Thyroid gland, Submandibular gland; va: Left common carotid artery
+ mu: Sternocleidomastoid muscle> | Sternocleidomastoid | m-sternocleidomastoid
a-127-13 | N | accessory / xi / 11 | The accessory nerve (XI). | C2 and C3 carry position sense from it. Acting alone, it turns the face to the opposite side.
a-127-3 | Name the other two boundaries of the triangle that lies in front of the pinned muscle. | midline / middle + mandible / jaw | The midline of the neck and the lower border of the mandible. | This is the anterior triangle. The carotid sheath lies partly under the muscle.
+ mu: Sternohyoid muscle | Sternohyoid | m-sternohyoid
a-139-15 | Name the nerve loop that supplies the pinned muscle, and what the muscle does after swallowing. | ansa + depress / lower / down | The ansa cervicalis (C1–C3); it pulls the hyoid bone down. | All the strap muscles use this loop except thyrohyoid, which uses C1 with the hypoglossal nerve.

= neck-below | Under the jaw, from below and in front | head | 10 -40 |
whole: sk: @head
frame: sk: Mandible, Hyoid bone
show: sk: Mandible, Hyoid bone, Thyroid cartilage, @teeth, Temporal bone!; mu: Anterior belly of digastric muscle!, Posterior belly of digastric muscle!, Intermediate tendon of digastric muscle!, Mylohyoid muscle!, Stylohyoid muscle!, Thyrohyoid muscle!; vi: Submandibular gland!
+ mu: Anterior belly of digastric muscle | Digastric (anterior belly) | m-digastric
a-139-15 | The two bellies of the pinned muscle have different nerves. Name both. | trigeminal / v3 / mandibular / mylohyoid / 5 + facial / vii / 7 | Anterior belly: nerve to mylohyoid (V3). Posterior belly: facial nerve (VII). | The bellies come from the first and second pharyngeal arches.
+ mu: Mylohyoid muscle | Mylohyoid | m-mylohyoid
y2-204-26 | Name the part of the mouth that the pinned muscle forms, and how it helps swallowing. | floor + lift / raise / elevat | The floor of the mouth; it lifts the hyoid bone and tongue. | The submandibular gland folds round its back edge.

= carotids | Vessels and nerves of the left side of the neck, from the front, jaw removed | head | 12 0 | w 640 h 800 fn .05 fv .02
whole: sk: @neck | sk: Frontal bone, Parietal bone!
frame: sk: Cricoid cartilage, Hyoid bone, Atlas (C1); va: Internal carotid artery, External carotid artery
show: sk: @cspine, Hyoid bone, Thyroid cartilage, Cricoid cartilage, Temporal bone, Occipital bone; vi: Trachea; va: Left common carotid artery, Internal carotid artery, External carotid artery, Facial artery, Occipital artery, Superficial temporal artery, Maxillary artery, Left subclavian artery, Vertebral artery; ne: Vagus nerve (X), Accessory nerve (XI)
+ va: Left common carotid artery | Common carotid artery | a-common-carotid-artery | .3 .7
a-127-6 | At which level does the pinned vessel divide, and which cranial nerve carries signals from the pressure sensor there? | c4 / c3 / thyroid cartilage / 4 + glossopharyngeal / ix / 9 | At C4 (upper border of the thyroid cartilage); the glossopharyngeal nerve (IX). | The carotid sinus senses pressure. The carotid body senses oxygen, carbon dioxide and pH.
+ va: Internal carotid artery | Internal carotid artery | a-internal-carotid-artery | .72 .5
a-127-6 | A clot from the pinned vessel causes sudden, brief loss of sight in one eye. Name the branch it entered. | ophthalmic / retinal | The ophthalmic artery (then the central retinal artery). | Amaurosis fugax. The pinned vessel has no branches in the neck.
+ va: External carotid artery | External carotid artery | a-external-carotid-artery | .75 .2
a-127-6 | Name the two terminal branches of the pinned vessel, and the gland in which it divides. | maxillary + superficial temporal + parotid | The maxillary and superficial temporal arteries; the parotid gland. | Its first branch in front is the superior thyroid artery.
+ ne: Vagus nerve (X) | Vagus nerve | n-vagus-nerve-cn-x
a-127-4 | Name the two vessels that share a sheath with the pinned nerve. | carotid + jugular | The common (then internal) carotid artery and the internal jugular vein. | The nerve lies behind and between them. The sympathetic trunk lies behind the sheath, not in it.

= jugular | Great vessels of the neck, from the front | head | 0 0 | fv .02
whole: [uncut] sk: @neck
frame: sk: Hyoid bone, Cricoid cartilage, Manubrium of sternum, First rib!
show: sk: @cspine, Mandible, Hyoid bone, Thyroid cartilage, Cricoid cartilage, Clavicle!, First rib, First rib>, Manubrium of sternum; vi: Trachea; va: Left common carotid artery, Right common carotid artery, Internal jugular vein!, Left subclavian artery, Right subclavian artery, Left subclavian vein, Right subclavian vein, Left brachiocephalic vein, Right brachiocephalic vein, Superior vena cava, Brachiocephalic trunk
cut: [va] 0 1 0 144
+ va: Internal jugular vein | Internal jugular vein | | .5 .5
a-127-9 | Name the dural sinus that continues as the pinned vessel, and the foramen it leaves through. | sigmoid + jugular | The sigmoid sinus; the jugular foramen. | Nerves IX, X and XI leave through the same foramen.
a-127-5 | The pinned vessel on the right is used for central lines. Name the two heads of muscle between which the needle enters. | sternocleidomastoid / scm / sternal and clavicular / sternal + clavicular / sternocleidomastoid / scm | The sternal and clavicular heads of sternocleidomastoid. | The artery is medial to the vein. UK practice is to use ultrasound guidance.

= post-triangle | Posterior triangle of the neck, from the left | head | 95 5 | fn .07 fv .02
whole: sk: @neck
frame: mu: Sternocleidomastoid muscle, Scalenus anterior muscle; sk: Clavicle
show: sk: @cspine, Mandible, Hyoid bone, Temporal bone, Occipital bone, Clavicle, Scapula, First rib, Second rib, Manubrium of sternum; mu: Sternocleidomastoid muscle, Descending part of trapezius muscle, Transverse part of trapezius muscle, Scalenus anterior muscle, Scalenus medius muscle, Scalenus posterior muscle, Levator scapulae, Splenius capitis muscle; ne: Accessory nerve (XI), Superior trunk of brachial plexus, Middle trunk of brachial plexus, Inferior trunk of brachial plexus, Roots of brachial plexus; va: External jugular vein, Left subclavian artery, Left subclavian vein
+ mu: Scalenus medius muscle | Scalenus medius | m-middle-scalene
a-127-11 | Name the two structures that pass between the pinned muscle and the muscle in front of it. | brachial plexus / plexus + subclavian artery | The brachial plexus and the subclavian artery. | The subclavian vein passes in front of scalenus anterior. An extra rib can squeeze this gap.
+ ne: Accessory nerve (XI) | Accessory nerve | n-accessory-nerve-cn-xi | .75 .65
a-127-12 | A lymph node biopsy cuts the pinned nerve at the pin. Name the muscle that becomes weak, and the movement lost. | trapezius + shrug / shoulder / abduct / elevat | Trapezius; shrugging the shoulder (and raising the arm above 90°). | Sternocleidomastoid is spared, because its branches leave higher up. | was: A lymph node biopsy cuts the pinned nerve here. Name the muscle that becomes weak, and the movement lost.
+ va: External jugular vein | External jugular vein
a-127-9 | Into which vessel does the pinned vein drain, and why is it not used to measure venous pressure? | subclavian + valve / twist / tortuous / angle / kink | The subclavian vein; it has valves and takes a twisting course. | Use the internal jugular pulse, which runs straight to the right atrium.
+ ne: Superior trunk of brachial plexus | Upper trunk of the brachial plexus
a-107-12 | Name the roots of the pinned structure, and the position of the arm after it is torn at birth. | 5 + 6 + tip / medial / rotat / pronat / adduct | C5 and C6; the waiter's tip position (adducted, medially rotated, forearm pronated). | Erb's palsy, often after shoulder dystocia.

= thyroid | Front of the neck, muscles removed | head | 0 0 | fv .03 fn .06 zoom .72
whole: [tight] sk: @neck
frame: vi: Thyroid gland; sk: Hyoid bone, Cricoid cartilage
show: sk: Hyoid bone, Thyroid cartilage, Cricoid cartilage, @cspine; vi: Thyroid gland, Trachea; mu: Oblique part of cricothyroid muscle!, Straight part of cricothyroid muscle!, Thyrohyoid muscle!; va: Right common carotid artery, Left common carotid artery, Inferior thyroid artery!, Right subclavian artery, Left subclavian artery; ne: Vagus nerve (X)!
+ vi: Thyroid gland | Thyroid gland
a-126-4 | Why does a lump in the pinned organ move up on swallowing? | pretracheal / fascia / larynx / trachea | It is enclosed in the pretracheal fascia, which is fixed to the larynx. | A thyroglossal cyst also moves up when the tongue is put out.
a-126-5 | Name the point on the tongue where the pinned organ began to develop. | foramen caecum / foramen cecum / caecum / cecum | The foramen caecum. | It descends along the thyroglossal duct, where cysts or lingual thyroid tissue may remain.
+ va: Left common carotid artery | Common carotid artery | a-common-carotid-artery
a-127-7 | Name the edge of the muscle, and the cartilage level, at which you feel the pulse of the pinned vessel. | sternocleidomastoid / scm + thyroid / cricoid | The front edge of sternocleidomastoid, at the level of the thyroid cartilage. | Never press both sides at once.

= parathyroid | Organs of the neck, from behind | head | 180 0 | fv .03 zoom .6
whole: sk: @neck
frame: vi: Thyroid gland, Superior parathyroid gland!, Inferior parathyroid gland!
show: sk: Thyroid cartilage, Cricoid cartilage, Hyoid bone; vi: Thyroid gland, Trachea, Superior parathyroid gland!, Inferior parathyroid gland!; mu: Inferior pharyngeal constrictor!; va: Inferior thyroid artery!, Left common carotid artery, Right common carotid artery
+ vi: Superior parathyroid gland | Superior parathyroid gland
a-126-4 | The pinned organ and its partners are removed by accident. Name the blood result that changes, and one symptom. | calcium / hypocalc + tingl / cramp / spasm / tetany / numb / paraesth / seiz / chvostek / trousseau | Low calcium; tingling round the mouth or in the fingers, cramps or tetany. | They are supplied mainly by the inferior thyroid artery.
+ vi: Inferior parathyroid gland | Inferior parathyroid gland
a-126-5 | Name the pharyngeal pouch that forms the pinned organ, and the other organ from the same pouch. | third / 3 + thymus | The third pouch; the thymus. | It is dragged down with the thymus, so it can end up in the chest. The superior glands come from the fourth pouch.
+ va: Inferior thyroid artery | Inferior thyroid artery
a-126-4 | Name the trunk that gives rise to the pinned vessel, and the nerve at risk when it is tied. | thyrocervical + recurrent laryngeal | The thyrocervical trunk; the recurrent laryngeal nerve. | Damage on one side gives a hoarse voice; on both sides it blocks the airway.

= larynx-front | Larynx, from the front and left | head | 45 0 |
whole: sk: @neck
frame: sk: Hyoid bone, Thyroid cartilage, Cricoid cartilage
show: sk: Hyoid bone, Thyroid cartilage, Cricoid cartilage, Arytenoid cartilage!; jo: Median cricothyroid ligament, Median thyrohyoid ligament; vi: Trachea, Epiglottis; mu: Oblique part of cricothyroid muscle!, Straight part of cricothyroid muscle!
+ jo: Median cricothyroid ligament | Median cricothyroid ligament (membrane)
a-139-14 | Why is the pinned structure cut in an emergency? | airway / intubat / breath / obstruct / cricothyr | To open the airway when a patient cannot be intubated or oxygenated (cricothyroidotomy). | It is just under the skin, below the vocal cords, and has few large vessels in front.
+ sk: Cricoid cartilage | Cricoid cartilage
a-139-13 | Name the vertebral level of the pinned structure, and what makes it unlike the tracheal rings. | 6 / c6 + complete / full / whole | C6; it is a complete ring. | The larynx becomes the trachea here, and the pharynx becomes the oesophagus.
+ sk: Thyroid cartilage | Thyroid cartilage
a-139-15 | Name the vertebral level of the top edge of the pinned structure, and the vessel that divides there. | 4 / c4 / c3 + carotid | C4; the common carotid artery. | The vocal folds attach to the back of its front angle.
+ mu: Oblique part of cricothyroid muscle | Cricothyroid | m-cricothyroid
a-139-16 | N | external laryngeal / external branch / external | The external branch of the superior laryngeal nerve (from X). | It is the only intrinsic muscle of the larynx not supplied by the recurrent laryngeal nerve.
a-139-19 | The nerve to the pinned muscle is cut in thyroid surgery. Describe the voice. | pitch / monoton / weak / tired / high | It is weak and cannot reach high notes. | The external laryngeal nerve runs with the superior thyroid artery. The pinned muscle tightens the vocal cords.

= larynx-back | Larynx, from behind | head | 180 5 |
whole: sk: @neck
frame: sk: Thyroid cartilage, Cricoid cartilage; vi: Epiglottis
show: sk: Hyoid bone, Thyroid cartilage, Cricoid cartilage, Arytenoid cartilage!, Corniculate cartilage!; vi: Trachea, Epiglottis; mu: Posterior crico-arytenoid muscle!, Transverse arytenoid muscle, Lateral crico-arytenoid muscle!, Ary-epiglottic part of oblique arytenoid muscle!, External part of thyro-arytenoid muscle!
+ mu: Posterior crico-arytenoid muscle | Posterior crico-arytenoid | m-posterior-cricoarytenoid
a-139-19 | The pinned muscle is paralysed on both sides. Why is this an emergency? | airway / breath / stridor / open / abduct / asphyx / obstruct | It is the only muscle that opens (abducts) the vocal cords, so the airway closes. | Both recurrent laryngeal nerves can be damaged in thyroid surgery.
a-139-16 | N | recurrent / inferior laryngeal | The recurrent laryngeal nerve (from X). | It is the only muscle that opens the vocal cords, so damage to the nerve on both sides can block the airway.
+ mu: Transverse arytenoid muscle | Transverse arytenoid | m-arytenoids-transverse-and-oblique
a-139-16 | Name what the pinned muscle does to the gap between the vocal cords. | clos / adduct / narrow | It closes the back part of the gap (adducts the arytenoid cartilages). | It is supplied by the recurrent laryngeal nerve.
+ vi: Epiglottis | Epiglottis
a-139-19 | Name the nerve that gives feeling to the larynx from the pinned structure down to the vocal cords. | internal laryngeal / superior laryngeal | The internal laryngeal nerve (from the superior laryngeal branch of the vagus). | Below the cords it is the recurrent laryngeal nerve. A fish bone in the piriform fossa can damage the first.

= pharynx-back | Back of the throat, from behind | head | 180 0 | w 640 h 800 fn .06
whole: sk: @neck
frame: mu: Superior pharyngeal constrictor!, Inferior pharyngeal constrictor!
show: sk: Mandible, Hyoid bone, Thyroid cartilage, Cricoid cartilage, Sphenoid bone, Occipital bone, Temporal bone!; mu: Superior pharyngeal constrictor!, Middle pharyngeal constrictor!, Inferior pharyngeal constrictor!, Stylopharyngeus muscle!, Medial pterygoid muscle!, Stylohyoid muscle!; vi: Trachea, Oesophagus
+ mu: Superior pharyngeal constrictor | Superior constrictor of the pharynx | m-superior-pharyngeal-constrictor
a-139-9 | N | vagus / x / 10 / pharyngeal plexus | The vagus nerve (X), through the pharyngeal plexus. | Of the pharyngeal muscles, only stylopharyngeus is supplied by the glossopharyngeal nerve (IX).
a-139-8 | Pus collects between the tonsil and the pinned muscle. Name the condition, and one sign in the mouth. | quinsy / peritonsillar + uvula / trismus / swell / bulge / jaw | Quinsy (peritonsillar abscess); the uvula is pushed to the other side, or trismus. | The muscle forms the bed of the tonsil.
+ mu: Inferior pharyngeal constrictor | Inferior constrictor of the pharynx | m-inferior-pharyngeal-constrictor
a-139-11 | Name the pouch that bulges out between the two parts of the pinned muscle, and one symptom. | zenker / pharyngeal + dysphag / regurgit / halitosis / breath / swallow / cough / gurgl | A pharyngeal (Zenker's) pouch; trouble swallowing, regurgitation of old food or bad breath. | The weak spot is Killian's dehiscence, above cricopharyngeus.
+ mu: Stylopharyngeus muscle | Stylopharyngeus | m-stylopharyngeus
a-139-9 | Name the only motor nerve to the pinned muscle, and the reflex whose sensory limb it carries. | glossopharyngeal / ix / 9 + gag | The glossopharyngeal nerve (IX); the gag reflex. | The vagus carries the motor limb of the gag reflex, and supplies all other pharyngeal muscles.

= head-section | Head, cut in the midline, seen from the right | head | -90 0 |
whole: [tight] sk: @head
frame: sk: Frontal bone, Occipital bone, Mandible, Hyoid bone
show: sk: /^(Parietal|Temporal|Palatine) bone\.l$/, /^(Maxilla|Inferior nasal concha bone)\.l$/, Nasal bone, Frontal bone, Occipital bone, Sphenoid bone, Mandible, Hyoid bone, Thyroid cartilage, Cricoid cartilage, @cspine; vi: Tongue, Soft palate, Epiglottis, Trachea, Adenohypophysis, Neurohypophysis, Oesophagus; mu: Genioglossus muscle, Geniohyoid muscle, Mylohyoid muscle; ne: Midbrain, Pons, Medulla oblongata, Corpus callosum
cut: -1 0 0 0
+ vi: Tongue | Tongue
y2-204-32 | Name the nerve that carries both taste and touch from the back third of the pinned organ. | glossopharyngeal / ix / 9 | The glossopharyngeal nerve (IX). | The front two-thirds use V3 (lingual nerve) for touch and VII (chorda tympani) for taste.
+ mu: Genioglossus muscle | Genioglossus | m-genioglossus
y2-204-33 | X | protru / stick / out / forward | Pushing the tongue out (protrusion). | In a hypoglossal palsy the tongue points to the weak side, because the healthy muscle pushes it across.
y2-204-33 | The pinned muscle relaxes in an unconscious patient. Name the danger, and the manoeuvre that helps. | airway / obstruct / breath + jaw thrust / chin lift / jaw / chin | The tongue falls back and blocks the airway; jaw thrust or head tilt with chin lift. | The muscle pulls the tongue forwards from the back of the chin.
+ vi: Soft palate | Soft palate
a-139-2 | A patient says "ah" and the uvula moves to the left. Which nerve is damaged, and on which side? | vagus / x / 10 + right | The right vagus nerve. | The healthy side pulls the uvula towards itself. Tensor veli palatini is the only palate muscle supplied by V3.
+ sk: Inferior nasal concha bone | Inferior nasal concha
y2-207-15 | Name the duct that opens beneath the pinned structure. | nasolacrimal | The nasolacrimal duct, into the inferior meatus. | This is why your nose runs when you cry.

= septum | Nasal septum, from the left, left half of the skull removed | head | 90 0 |
whole: sk: @head
frame: sk: Nasal septal cartilage, Vomer, Ethmoid bone
show: sk: @skull, Nasal septal cartilage, Lateral process of nasal septal cartilage!; vi: Soft palate, Adenohypophysis
cut: 1 0 0 .25
+ sk: Nasal septal cartilage | Septal cartilage of the nose
y2-207-12 | Name the area on the pinned structure where most nosebleeds start, and two arteries that meet there. | little / kiesselbach + sphenopalatine / ethmoid / greater palatine / facial / labial | Little's area (Kiesselbach's plexus); any two of the sphenopalatine, anterior ethmoidal, greater palatine and superior labial (facial) arteries. | A septal haematoma must be drained quickly, because the cartilage gets its blood from the layer that covers it.

= tears | Left orbit, from the front, eye removed | head | 35 5 |
whole: sk: @head
frame: sk: Zygomatic bone, Maxilla; ne: Lacrimal gland
show: sk: @skull; ne: Nasolacrimal duct, Lacrimal sac, Lacrimal gland
+ ne: Lacrimal sac | Lacrimal sac
y2-207-15 | Tears leave the pinned structure by a duct. Into which part of the nasal cavity does the duct open? | inferior meatus / inferior | The inferior meatus, below the inferior concha. | This is the nasolacrimal duct. If it stays blocked in a baby, the eye waters and becomes sticky.

= mouth-floor | Floor of the mouth, from the left, mandible removed | head | 90 -10 | fn .06 fv .03 zoom .85
whole: sk: @head
frame: mu: Hyoglossus muscle, Genioglossus muscle; vi: Submandibular gland, Tongue
show: sk: Hyoid bone, Thyroid cartilage, Maxilla, @cspine, Temporal bone, Sphenoid bone; vi: Tongue, Submandibular gland, Submandibular duct, Sublingual gland; mu: Hyoglossus muscle, Genioglossus muscle, Geniohyoid muscle, Stylohyoid muscle, Middle pharyngeal constrictor, Superior pharyngeal constrictor; ne: Lingual nerve, Hypoglossal nerve (XII)
+ vi: Submandibular gland | Submandibular gland
y2-204-27 | Name the branch of the facial nerve that carries secretomotor fibres to the pinned gland, and the ganglion where they synapse. | chorda tympani + submandibular | The chorda tympani; the submandibular ganglion. | They travel with the lingual nerve. In surgery the marginal mandibular branch of VII is at risk.
y2-204-28 | Give one reason why stones form more often in the pinned gland than in the parotid. | uphill / gravity / long / thick / mucous / mucus / calcium / narrow / viscous / upward | Its duct is long and runs uphill, and its saliva is thicker and richer in calcium. | Pain and swelling come on at mealtimes.
+ mu: Hyoglossus muscle | Hyoglossus | m-hyoglossus
y2-204-31 | X | depress / down / lower / retract / pull | Pulling the tongue down (and back). | The hypoglossal nerve runs over its outer surface, and the lingual artery runs beneath it.
+ ne: Hypoglossal nerve (XII) | Hypoglossal nerve | n-hypoglossal-nerve-cn-xii
y2-204-31 | Name the one tongue muscle that the pinned nerve does not supply, and the nerve that does. | palatoglossus + vagus / x / pharyngeal plexus / 10 | Palatoglossus; the vagus nerve (pharyngeal plexus). | A lower motor neurone lesion also causes wasting and fasciculation on the same side.
+ vi: Sublingual gland | Sublingual gland
y2-204-27 | Name the nerve that loops under the duct beside the pinned gland and is at risk in surgery. | lingual | The lingual nerve. | It passes from lateral to medial beneath the submandibular duct.

= ear | Middle and inner ear, left side, from the front | head | 10 10 | zoom .75
whole: sk: @head
frame: sk: Malleus, Incus, Stapes; ne: Cochlea, Vestibule, Tympanic membrane
show: sk: Malleus, Incus, Stapes; ne: Cochlea, Vestibule, Tympanic membrane, Auditory tube, Cochlear nerve, Vestibular nerve, Vestibulocochlear nerve (VIII), Facial nerve (VII), Chorda tympani
+ sk: Stapes | Stapes
y2-219-31 | The muscle that steadies the pinned bone is paralysed. Name the symptom, and the nerve. | loud / hyperacusis / sound + facial / vii / 7 | Sounds seem too loud (hyperacusis); the facial nerve (VII). | Stapedius is the smallest skeletal muscle. This sign places the lesion within the temporal bone.
y2-208-34 | The base of the pinned bone becomes fixed. Name the type of deafness, and the condition. | conduct + otosclerosis | Conductive hearing loss; otosclerosis. | The base sits in the oval window. Rinne's test is negative on that side.
+ sk: Malleus | Malleus
y2-208-22 | Name the muscle attached to the pinned bone, and its nerve. | tensor tympani + mandibular / v3 / trigeminal / 5 | Tensor tympani; the mandibular nerve (V3). | It comes from the first pharyngeal arch, like the incus and the muscles of mastication.
+ ne: Cochlea | Cochlea
y2-208-34 | Where in the pinned organ are high notes detected: the base or the tip? Which are lost first with age? | base + high | At the base; high notes are lost first. | Presbycusis is a sensorineural loss. The organ of Corti sits on the basilar membrane.
+ ne: Vestibule | Vestibule and semicircular canals
y2-208-35 | Name the movement detected by the ampullae of the pinned organ, and the movement detected by the maculae. | rotat / turn / angular + linear / gravity / tilt / straight / accelerat | Ampullae: rotation. Maculae (utricle and saccule): straight-line movement and gravity. | Loose crystals in the posterior canal cause benign paroxysmal positional vertigo.
+ ne: Auditory tube | Auditory tube
y2-208-27 | Give one reason why the pinned structure lets infection spread more easily in small children. | short / horizontal / wide / straight / flat | It is shorter, wider and more horizontal. | It joins the nasopharynx to the middle ear, and opens when we swallow or yawn.
+ ne: Tympanic membrane | Tympanic membrane
y2-208-22 | Name the nerve that crosses the upper part of the pinned structure, and the sense lost if it is cut in ear surgery. | chorda tympani + taste | The chorda tympani; taste on the front two-thirds of the tongue. | A healthy membrane shows a cone of light pointing down and forwards.

# ---------------------------------------------------------------- BRAIN AND SPINE
= brain-side | Brain, from the left | neuro | 90 0 |
frame: ne: Precentral gyrus, Occipital pole, Temporal pole, Pons, Superior frontal gyrus, Inferior semilunar lobule
show: ne: /^(Precentral|Postcentral|Paracentral|Superior (frontal|parietal|temporal|occipital)|Middle (frontal|temporal|occipital)|Inferior (frontal|temporal|occipital)|Angular|Supramarginal|Opercular|Triangular|Orbital (part|gyri|sulci)|Central sulcus|Lateral occip|Medial occip|Anterior occ|Occipital pole|Occipitotemporal|Temporal (pole|plane)|Intraparietal|Insula|Lat_Fis|Transverse (fronto|temporal|occ)|Circular|Collateral|Lunate|Precuneus|Cuneus|Lingual gyrus|Calcarine|Cingulate|Subparietal|Parieto|Straight gyrus|Olfactory sulcus|Sulcus interm| ?Posterior transverse).*\.l$/, /^(Superior semilunar|Inferior semilunar|Anterior quadrangular|Posterior quadrangular|Biventral|Gracile) lobule\.l$/, /^(Tonsil of cer|Flocculus|Wing of central).*\.l$/, Pons!, Medulla oblongata!
+ ne: Precentral gyrus | Precentral gyrus
y2-231-6 | The outer part of the pinned area is damaged by a stroke. Name the parts of the body that are weakest, and the artery. | face / arm / hand + middle cerebral / mca | The face and arm on the opposite side; the middle cerebral artery. | The leg area lies on the inner surface, supplied by the anterior cerebral artery.
a-119-5 | Name the tract that begins in the pinned area, and the level at which most of its fibres cross. | corticospinal / pyramidal + medulla / pyramid | The corticospinal tract; the pyramids of the medulla. | About 85–90% of fibres cross there and form the lateral corticospinal tract.
+ ne: Postcentral gyrus | Postcentral gyrus | | .5 .5
y2-231-7 | Name the thalamic nucleus that sends touch from the body to the pinned area. | ventral post / vpl / ventroposter / posterolateral | The ventral posterolateral (VPL) nucleus. | The ventral posteromedial nucleus relays the face.
+ ne: Opercular part of inferior frontal gyrus | Broca's area (inferior frontal gyrus) | | .5 .5
y2-209-29 | Describe the speech of a patient with damage to the pinned area. Can they understand you? | non fluent / nonfluent / broken / effort / slow / few / halting / telegraph + understand / intact / comprehen / yes | Slow, effortful, broken speech; understanding is mostly intact. | Expressive dysphasia. The area is usually on the left, supplied by the upper division of the middle cerebral artery.
+ ne: Superior temporal gyrus (Lateral part) | Superior temporal gyrus | | .75 .3
y2-209-29 | Damage to the back of the pinned area on the left affects language. Describe the speech. | fluent / nonsense / makes no sense / meaningless / word salad / neologis / jargon | Fluent speech that makes little sense, with poor understanding. | Receptive (Wernicke's) dysphasia. Hearing is processed on the upper surface of the same gyrus.

= brain-mid | Brain, cut in the midline, right face of the left half | neuro | -90 0 |
frame: ne: Superior frontal gyrus, Occipital pole, Medulla oblongata, Precuneus
show: ne: /^(Precentral|Postcentral|Paracentral|Superior (frontal|parietal|temporal|occipital)|Middle (frontal|temporal|occipital)|Inferior (frontal|temporal|occipital)|Angular|Supramarginal|Opercular|Triangular|Orbital (part|gyri|sulci)|Central sulcus|Lateral occip|Medial occip|Anterior occ|Occipital pole|Occipitotemporal|Temporal (pole|plane)|Intraparietal|Insula|Lat_Fis|Transverse (fronto|temporal|occ)|Circular|Collateral|Lunate|Precuneus|Cuneus|Lingual gyrus|Calcarine|Cingulate|Subparietal|Parieto|Straight gyrus|Olfactory sulcus|Sulcus interm| ?Posterior transverse).*\.l$/, /^(Superior semilunar|Inferior semilunar|Anterior quadrangular|Posterior quadrangular|Biventral|Gracile) lobule\.l$/, /^(Tonsil of cer|Flocculus|Wing of central).*\.l$/, White matter of telencephalon, Corpus callosum, Anterior commissure, Posterior commissure, Septum pellucidum, Fornix, Thalamus, Hypothalamus, Mamillary body, Optic chiasm, Midbrain, Pons, Medulla oblongata, Superior colliculus, Inferior colliculus, Uvula of vermis, Tuber of vermis, Pyramis of vermis, Nodule of vermis, Lingula of cerebellum, Folium of vermis, Declive, Culmen, Central lobule; vi: Pineal gland, Adenohypophysis, Neurohypophysis
cut: -1 0 0 0
+ ne: Corpus callosum | Corpus callosum | | .5 .1
a-109-3 | The pinned structure is cut to treat severe epilepsy. What does it normally do, and which artery supplies most of it? | connect / join / link / communicat + anterior cerebral / aca | It joins the two cerebral hemispheres; the anterior cerebral artery. | It is a commissure: the largest bundle of white matter in the brain.
+ ne: Cuneus | Cuneus
a-142-10 | Damage to the pinned area affects which part of the visual field? | lower / inferior + opposite / contralateral / right | The lower part, on the opposite side. | The cuneus lies above the calcarine sulcus. The lingual gyrus below it sees the upper field.
+ ne: Paracentral gyrus and sulcus* | Paracentral lobule
y2-209-29 | A stroke damages the pinned area. Name the limb affected, and the artery blocked. | leg / lower limb / foot + anterior cerebral / aca | The opposite leg; the anterior cerebral artery. | Urinary incontinence can follow, because the bladder is also represented here.
+ ne: Cingulate gyrus and sulcus (Middle anterior part) | Cingulate gyrus
y2-230-15 | Name the system to which the pinned area belongs, and one of its functions. | limbic + emotion / memory / behav / motiv / pain / mood | The limbic system; emotion, motivation and memory. | A swollen frontal lobe can push this gyrus under the falx: subfalcine herniation.
+ vi: Pineal gland | Pineal gland
a-126-6 | Name the hormone made by the pinned organ, and the eye sign when a tumour of the organ presses on the midbrain. | melatonin + up / upward / upwards / upgaze / vertical | Melatonin; loss of upward gaze (Parinaud's syndrome). | It may also block the aqueduct and cause hydrocephalus. | was: Name the hormone made by the pinned organ, and the sign of gaze if a tumour here presses on the midbrain.

= pituitary | Middle of the skull base, cut in the midline, seen from the right | neuro | -90 0 |
whole: sk: @head; ne: @brainl
frame: vi: Adenohypophysis, Neurohypophysis; sk: Sinus of sphenoid bone; ne: Pons
show: sk: Sphenoid bone, Occipital bone, Ethmoid bone, Frontal bone, Temporal bone, Sinus of sphenoid bone; ne: Hypothalamus, Optic chiasm, Optic nerve (II), Mamillary body, Midbrain, Pons, Medulla oblongata, Corpus callosum, Thalamus, Fornix; vi: Adenohypophysis, Neurohypophysis, Pineal gland; va: Basilar artery
cut: [sk ne] -1 0 0 0
+ vi: Adenohypophysis | Anterior lobe of the pituitary gland
a-126-5 | Name the tissue in the embryo that forms the pinned structure. | rathke / oral ectoderm / roof of the mouth / ectoderm | Rathke's pouch (ectoderm from the roof of the mouth). | The posterior lobe grows down from the floor of the brain. A craniopharyngioma comes from remnants of the pouch.
a-126-2 | How do signals from the hypothalamus reach the pinned structure? | portal / blood / hypophysial / hypophyseal | As hormones, in the hypophysial portal veins. | The posterior lobe is different: nerve fibres run into it directly.
+ vi: Neurohypophysis | Posterior lobe of the pituitary gland
a-126-2 | Name the two hormones released from the pinned structure. | antidiuretic / adh / vasopressin / avp + oxytocin | Antidiuretic hormone (vasopressin) and oxytocin. | They are made in the hypothalamus. Lack of the first causes arginine vasopressin deficiency (cranial diabetes insipidus).
+ ne: Mamillary body | Mamillary body
y2-230-15 | The pinned structure is damaged in heavy drinkers. Name the vitamin that is lacking, and the function that suffers. | thiamin / b1 + memory | Thiamine (vitamin B1); memory. | Wernicke's encephalopathy: confusion, ataxia and eye signs. Untreated, it leads to Korsakoff's syndrome.
+ sk: Sinus of sphenoid bone | Sphenoidal sinus
y2-207-15 | Into which part of the nasal cavity does the pinned space drain? | spheno | The spheno-ethmoidal recess. | It is the surgeon's route to the pituitary gland, which lies just above.

= brain-below | Brain, from below | neuro | 0 -90 | w 640 h 800
frame: ne: Occipital pole!, Orbital gyri!, Inferior temporal gyrus!
show: ne: /^(Precentral|Postcentral|Paracentral|Superior (frontal|parietal|temporal|occipital)|Middle (frontal|temporal|occipital)|Inferior (frontal|temporal|occipital)|Angular|Supramarginal|Opercular|Triangular|Orbital (part|gyri|sulci)|Central sulcus|Lateral occip|Medial occip|Anterior occ|Occipital pole|Occipitotemporal|Temporal (pole|plane)|Intraparietal|Insula|Lat_Fis|Transverse (fronto|temporal|occ)|Circular|Collateral|Lunate|Precuneus|Cuneus|Lingual gyrus|Calcarine|Cingulate|Subparietal|Parieto|Straight gyrus|Olfactory sulcus|Sulcus interm| ?Posterior transverse).*\.[lr]$/, /^(Superior semilunar|Inferior semilunar|Anterior quadrangular|Posterior quadrangular|Biventral|Gracile) lobule\.[lr]$/, /^(Tonsil of cer|Flocculus|Wing of central).*\.[lr]$/, Pons!, Medulla oblongata!, Midbrain!, Base of peduncle!, Mamillary body!, Optic chiasm!, Optic tract!, Optic nerve (II)!, Olfactory nerve (I)!, Uvula of vermis, Pyramis of vermis, Tuber of vermis
cut: 0 -1 0 -152
+ ne: Olfactory nerve (I) | Olfactory nerve and tract | n-olfactory-nerve-cn-i
y2-207-17 | A head injury shears the fibres entering the pinned structure. Name the plate of bone they cross, and the bone it belongs to. | cribriform + ethmoid | The cribriform plate of the ethmoid bone. | Loss of smell with clear fluid from the nose suggests a leak of cerebrospinal fluid.
+ ne: Optic chiasm | Optic chiasm
a-142-10 | A pituitary tumour presses on the pinned structure. Name the visual loss. | bitemporal | Bitemporal hemianopia. | Fibres from the nasal half of each retina cross here. They carry the outer visual fields.
+ ne: Medial occipitotemporal gyrus (Parahippocampal*) | Parahippocampal gyrus
a-142-7 | The front end of the pinned area is pushed through the tentorial notch. Name the nerve that is squeezed, and the first sign. | oculomotor / iii / third / 3 + pupil / dilat | The oculomotor nerve (III); a fixed, dilated pupil on the same side. | Uncal herniation. Parasympathetic fibres lie on the outside of the nerve, so the pupil goes first.

= willis | Arteries at the base of the brain, from below | neuro | 0 -90 | fv .03 w 640 h 800
whole: ne: @brain
frame: va: Middle cerebral artery (M1-segment)!, Anterior cerebral artery!, Basilar artery; ne: Medulla oblongata!
ghost: ne: Pons!, Medulla oblongata!, Midbrain!
show: va: Basilar artery, Vertebral artery!, Anterior cerebral artery!, Posterior communicating artery!, Middle cerebral artery (M1-segment)!, Internal carotid artery!, Posterior cerebral artery!, Superior cerebellar artery!, Anterior inferior cerebellar artery!, Posterior inferior cerebellar artery!
cut: [va] 0 -1 0 -156
+ va: Middle cerebral artery (M1-segment) | Middle cerebral artery | a-middle-cerebral-artery
y2-209-29 | The pinned vessel on the left is blocked. Besides weakness of the right face and arm, name two deficits. | dysphas / aphas / speech / language + hemianop / visual / vision / sensory / sensation | Dysphasia and right homonymous hemianopia (also sensory loss). | Its small deep branches supply the internal capsule, which is a common site of lacunar stroke.
+ va: Anterior cerebral artery | Anterior cerebral artery | a-anterior-cerebral-artery
y2-209-29 | Name the limb most affected by a stroke in the pinned vessel, and the surface of the brain it supplies. | leg / lower + medial / inner | The leg on the opposite side; the medial surface of the frontal and parietal lobes. | Aneurysms are commonest near where its two sides are joined by the anterior communicating artery.
+ va: Posterior communicating artery | Posterior communicating artery
y2-209-31 | An aneurysm of the pinned vessel presses on a nearby nerve. Name the nerve, and describe the pupil. | oculomotor / iii / third / 3 + dilat / large / big | The oculomotor nerve (III); large and unreactive. | A painful third nerve palsy with a dilated pupil needs urgent imaging. Diabetes usually spares the pupil.
+ va: Posterior cerebral artery | Posterior cerebral artery | a-posterior-cerebral-artery | .1 .1
a-142-10 | Name the visual loss when the pinned vessel is blocked, and the part of vision often spared. | hemianop + macula / central | Homonymous hemianopia on the opposite side; central (macular) vision. | The macular area also gets blood from the middle cerebral artery.
+ va: Basilar artery | Basilar artery | a-basilar-artery
y2-209-30 | The pinned vessel is blocked. The patient is awake but can only move the eyes up and down. Name the syndrome, and the part of the brainstem damaged. | locked + pons | Locked-in syndrome; the ventral pons. | Vertical gaze is controlled from the midbrain, which is spared.
+ va: Vertebral artery | Vertebral artery | a-vertebral-artery
y2-209-28 | Name the vessel that gives rise to the pinned artery, and the holes it climbs through in the neck. | subclavian + transvers | The subclavian artery; the foramina transversaria of C6 to C1. | It enters the skull through the foramen magnum.
+ va: Posterior inferior cerebellar artery | Posterior inferior cerebellar artery
y2-209-29 | Name the syndrome when the pinned vessel is blocked, and describe the loss of pain and temperature sense. | lateral medullary / wallenberg + face + opposite / contralateral / body | Lateral medullary (Wallenberg's) syndrome; the face on the same side and the body on the opposite side. | Vertigo, ataxia, Horner's syndrome and trouble swallowing complete the picture.

= brainstem-front | Brainstem and cranial nerves, from the front | neuro | 0 0 | fn .02 w 640 h 800
whole: [tight] ne: @brain
frame: ne: Pons!, Medulla oblongata!, Midbrain!, Base of peduncle!
show: ne: Pons!, Medulla oblongata!, Midbrain!, Base of peduncle!, Pyramid of medulla oblongata!, Olive!, Optic chiasm!, Optic tract!, Mamillary body!, Oculomotor nerve (III)!, Trochlear nerve (IV)!, Trigeminal nerve (V)!, Sensory root of trigeminal nerve!, Motor root of trigeminal nerve!, Abducens nerve (VI)!, Facial nerve (VII)!, Vestibulocochlear nerve (VIII)!, Glossopharyngeal nerve (IX)!, Vagus nerve (X)!, Accessory nerve (XI)!, Hypoglossal nerve (XII)!, Superior semilunar lobule!, Inferior semilunar lobule!, Biventral lobule!, Flocculus!, Anterior quadrangular lobule!, Tonsil of cerebellum!
+ ne: Pyramid of medulla oblongata | Pyramid of the medulla | | in
y2-231-5 | The pinned structure is damaged above the crossing. Which side of the body is weak, and which signs appear in the limbs later? | opposite / contralateral / right + increased / brisk / spastic / hyperreflex / tone / babinski / plantar | The opposite side; increased tone, brisk reflexes and an upgoing plantar. | These are upper motor neurone signs. The corticospinal fibres cross at its lower end.
+ ne: Olive | Olive | | in
a-119-3 | Name the cranial nerve that leaves the groove between the pinned structure and the pyramid. | hypoglossal / xii / 12 | The hypoglossal nerve (XII). | Nerves IX, X and XI leave behind the olive.
+ ne: Trigeminal nerve (V) | Trigeminal nerve | n-trigeminal-nerve-cn-v | .15 .15
a-119-2 | Name the eye reflex whose sensory limb is carried by the pinned nerve, and the nerve of its motor limb. | corneal / blink + facial / vii / 7 | The corneal reflex; the facial nerve (VII). | Loss of this reflex is an early sign of a tumour at the cerebellopontine angle.
+ ne: Vestibulocochlear nerve (VIII) | Vestibulocochlear nerve | n-vestibulocochlear-nerve-cn-viii
a-119-2 | A slow-growing tumour of the pinned nerve causes one-sided deafness. Name the tumour, and the next cranial nerve to suffer. | schwannoma / acoustic neuroma + trigeminal / v / 5 / facial / vii / 7 | A vestibular schwannoma (acoustic neuroma); the trigeminal (V) or facial (VII) nerve. | It grows at the cerebellopontine angle. Tumours on both sides suggest neurofibromatosis type 2.
+ ne: Pons | Pons
a-119-3 | Name the four cranial nerves whose nuclei lie mainly in the pinned part of the brainstem. | trigeminal / 5 / v + abducens / 6 / vi + facial / 7 / vii + vestibulocochlear / 8 / viii | Nerves V, VI, VII and VIII. | Rule of four: midbrain III and IV, pons V to VIII, medulla IX to XII.

= brainstem-back | Brainstem, from behind, cerebellum removed | neuro | 180 15 | fn .02 w 640 h 800
whole: ne: @brain
frame: ne: Pons!, Medulla oblongata!, Midbrain!, Superior colliculus!
show: ne: Pons!, Medulla oblongata!, Midbrain!, Superior colliculus!, Inferior colliculus!, Superior cerebellar peduncle!, Trochlear nerve (IV)!, Thalamus!, Medial geniculate body!, Lateral geniculate body!, Habenula, Posterior commissure; vi: Pineal gland
+ ne: Superior colliculus | Superior colliculus
a-119-3 | Is the pinned structure concerned with vision or hearing? Name the movement it controls. | vision / visual / sight + eye / head / gaze | Vision; reflex movements of the eyes and head towards something seen. | Superior: seeing. Inferior: hearing.
+ ne: Inferior colliculus | Inferior colliculus
a-119-3 | Name the sense relayed by the pinned structure, and the thalamic body it sends signals to. | hearing / auditory / sound + medial geniculate | Hearing; the medial geniculate body. | Medial for music, lateral for light.
+ ne: Lateral geniculate body | Lateral geniculate body
a-142-10 | Name the tract that ends in the pinned structure, and the visual loss if that tract is cut. | optic tract / optic + homonymous / hemianop | The optic tract; homonymous hemianopia on the opposite side. | From here the optic radiation runs to the occipital lobe.
+ ne: Superior cerebellar peduncle | Superior cerebellar peduncle
a-119-4 | The pinned structure carries most of the fibres leaving the cerebellum. On which side of the body do signs of cerebellar damage appear? | same / ipsilateral | The same side as the damage. | The fibres cross once here and again with the corticospinal tract. Signs: DANISH.

= basal-ganglia | Deep grey matter of the left hemisphere, from the left | neuro | 90 10 |
whole: ne: @brainl
frame: ne: Caudate nucleus, Putamen, Thalamus, Hippocampus, Amygdaloid body
show: ne: Caudate nucleus, Putamen, Globus pallidus, Thalamus, Hippocampus, Amygdaloid body, Fornix, Mamillary body
+ ne: Putamen | Putamen
y2-230-13 | Cells of the midbrain send dopamine to the pinned structure. Name where those cells lie, and the disease when they die. | substantia nigra / nigra + parkinson | The substantia nigra; Parkinson's disease. | Tremor, rigidity and bradykinesia appear on the opposite side first.
+ ne: Caudate nucleus | Caudate nucleus
y2-230-13 | The pinned structure shrinks in an inherited disease. Name the disease, and the movement disorder. | huntington + chorea | Huntington's disease; chorea. | Autosomal dominant, with a CAG repeat. The front horns of the lateral ventricles look large on a scan.
+ ne: Hippocampus | Hippocampus
y2-230-15 | Describe the memory loss when the pinned structure is damaged on both sides. | new / anterograde / recent / short | New memories cannot be formed (anterograde amnesia). | It shrinks early in Alzheimer's disease, and scarring here causes temporal lobe epilepsy.
+ ne: Amygdaloid body | Amygdala
y2-230-15 | Name the emotion most linked with the pinned structure. | fear / anx / aggress / anger | Fear (and aggression). | It lies in the temporal lobe, just in front of the hippocampus.

= thalamus | Deep parts of the brain, from above | neuro | 180 80 |
whole: [uncut] ne: @brain
frame: ne: Caudate nucleus!, Putamen!, Thalamus!
show: ne: Caudate nucleus!, Putamen!, Globus pallidus!, Thalamus!, Habenula; vi: Pineal gland
cut: 0 1 0 162.8
+ ne: Thalamus | Thalamus
y2-230-14 | Name the only sense that reaches the cortex without passing through the pinned structure first. | smell / olfact | Smell (olfaction). | A stroke here causes loss of all sensation on the opposite side, sometimes followed by burning pain.
+ ne: Globus pallidus | Globus pallidus
a-119-5 | Name the band of white matter between the pinned structure and the thalamus, and the main motor tract within it. | internal capsule + corticospinal / pyramidal / corticobulbar | The internal capsule (posterior limb); the corticospinal tract. | A small stroke here causes a pure motor weakness of the opposite face, arm and leg.

= ventricles | Fluid spaces of the brain, from the left | neuro | 70 5 |
whole: ne: @brain
frame: ne: Lateral ventricle!, Third ventricle, Fourth ventricle
show: ne: Lateral ventricle!, Third ventricle, Fourth ventricle, Aqueduct of midbrain, Central canal'
+ ne: Lateral ventricle | Lateral ventricle
y2-221-15 | Name the tissue in the pinned space that makes cerebrospinal fluid, and the opening through which the fluid leaves. | choroid plexus + interventricular / monro | The choroid plexus; the interventricular foramen (of Monro). | About 500 ml is made each day, but only about 150 ml is present at any time.
+ ne: Third ventricle | Third ventricle
y2-221-15 | Name the narrow channel that drains the pinned space, and the part of the brainstem it passes through. | aqueduct + midbrain | The cerebral aqueduct; the midbrain. | A blockage here enlarges the lateral and third ventricles, but not the fourth.
+ ne: Fourth ventricle | Fourth ventricle
y2-221-15 | Fluid leaves the pinned space through three openings. Name the space it enters, and where it returns to the blood. | subarachnoid + arachnoid / superior sagittal / venous / sinus / granulation | The subarachnoid space; through arachnoid granulations into the superior sagittal sinus. | One median and two lateral apertures. Scarring after meningitis causes a communicating hydrocephalus.

= dural | Folds of the dura and venous sinuses, from the left | neuro | 60 20 | fv .02
whole: [tight] ne: @brain
frame: ne: Falx cerebri, Tentorium cerebelli!
show: ne: Falx cerebri, Tentorium cerebelli!; va: Superior sagittal sinus, Inferior sagittal sinus, Straight sinus, Transverse sinus!, Sigmoid sinus!, Superior petrosal sinus!, Inferior petrosal sinus!, Cavernous sinus!, Occipital sinus, Internal jugular vein!
+ va: Superior sagittal sinus | Superior sagittal sinus
y2-209-34 | Name the vessels that tear as they cross to the pinned structure, and the bleed that follows. | bridging / cerebral vein + subdural | The bridging (cerebral) veins; a subdural haematoma. | More likely in older people and heavy drinkers, whose brains have shrunk. It is crescent-shaped on CT.
y2-209-33 | A woman taking the combined pill has a headache, papilloedema and a seizure. Name what has happened in the pinned vessel. | thromb / clot | A clot: cerebral venous sinus thrombosis. | CT or MR venography shows it. Treat with low molecular weight heparin, even if there is some bleeding.
+ va: Transverse sinus | Transverse sinus
y2-209-33 | Name the next two vessels that carry blood away from the pinned sinus. | sigmoid + jugular | The sigmoid sinus, then the internal jugular vein. | It runs along the attached edge of the tentorium. Mastoiditis can cause a clot in the sigmoid sinus.
+ va: Straight sinus | Straight sinus
y2-221-13 | Name the two vessels that join to form the pinned structure. | inferior sagittal + great cerebral / galen | The inferior sagittal sinus and the great cerebral vein (of Galen). | It runs where the falx meets the tentorium.
+ ne: Tentorium cerebelli | Tentorium cerebelli
y2-221-13 | Name the two parts of the brain that the pinned fold separates. | cerebell + occipital / cerebr / temporal | The cerebellum and the occipital (cerebral) lobes. | The gap at its front holds the midbrain, where a swollen brain can herniate.
+ va: Cavernous sinus | Cavernous sinus
a-142-8 | Name the nerve that runs through the middle of the pinned structure, beside the artery, and is usually affected first. | abducens / abducent / vi / 6 | The abducens nerve (VI), beside the internal carotid artery. | Nerves III, IV, V1 and V2 lie in its side wall.

= cord-section | Spinal cord in cross-section, back at the top | neuro | 0 67.5 | cap 1 pad .06
frame: ne: White matter of spinal cord
show: ne: Gracile fasciculus, Cuneate fasciculus, Central canal, Medial vestibulospinal tract, Intermediomedial nucleus, Nucleus proprius, Intermediolateral nucleus, Spinal reticular process, Lateral corticospinal tract, Rubrospinal tract, Lateral reticulospinal tract, Lateral vestibulospinal tract, Medial reticulospinal tract, Anterior corticospinal tract, Anterior spinothalamic tract, Lateral spinothalamic tract, Posterolateral tract, Posterior spinocerebellar tract, Anterior spinocerebellar tract, Tectospinal tract, Lateral intermediate substance, Posterior horn of spinal cord, Anterior horn of spinal cord, White matter of spinal cord
cut: 0.0000 0.9241 0.3820 132.725; 0.0000 -0.9241 -0.3820 -132.425
+ ne: Lateral corticospinal tract | Lateral corticospinal tract
a-133-1 | One side of the cord is cut. On which side of the body does damage to the pinned tract cause weakness, and why? | same / ipsilateral + cross / decussat / medulla | The same side, because the fibres have already crossed in the medulla. | Brown-Séquard syndrome: weakness and loss of vibration sense on the same side, loss of pain sense on the other.
+ ne: Lateral spinothalamic tract | Lateral spinothalamic tract
y2-231-7 | Name the two sensations carried in the pinned tract, and where its fibres cross. | pain + temperature + cord / spinal / level / segment / commissure | Pain and temperature; in the spinal cord, within one or two segments of entry. | A syrinx damages the crossing fibres first, giving a cape-like loss of pain sense.
+ ne: Gracile fasciculus | Gracile fasciculus
y2-231-7 | Name the sensations carried in the pinned tract, and the part of the body they come from. | vibration / proprio / position / touch + leg / lower | Vibration, position sense and fine touch; the leg and lower body. | The cuneate fasciculus, beside it, carries the arm. They are lost in B12 deficiency.
+ ne: Anterior horn of spinal cord | Anterior (ventral) horn
a-133-1 | Name the type of nerve cell in the pinned area, and two signs in the limb when it dies. | motor + wast / fasciculat / weak / flaccid / reflex / tone / atroph | Lower motor neurones; wasting, fasciculation, low tone and absent reflexes. | Polio and motor neurone disease attack these cells.
+ ne: Posterior spinocerebellar tract | Posterior spinocerebellar tract
a-133-1 | Name the information carried in the pinned tract, and where it ends. | proprio / position / muscle / joint + cerebell | Unconscious position sense from muscles and joints; the cerebellum on the same side. | Friedreich's ataxia affects this tract.
+ ne: Intermediolateral nucleus | Intermediolateral nucleus (lateral horn)
a-109-7 | Name the cells in the pinned area, and the range of cord segments in which they are found. | sympathetic / autonomic / preganglionic + 1 / t1 | Preganglionic sympathetic neurones; T1 to L2. | S2 to S4 has similar cells for the parasympathetic supply of the pelvis.

= spine-lumbar | Lumbar spine, cut in the midline, seen from the right | neuro | -90 0 | w 640 h 800
whole: sk: @spine, @pelvis, @ribsall, @skull, Mandible
frame: sk: Vertebra L2, Vertebra L3, Vertebra L4, Vertebra L5
show: sk: @lspine, Vertebra T12, Sacrum; jo: /^Intervertebral disc (T12-L1|L.*)$/, Anterior longitudinal ligament, Posterior longitudinal ligament, Ligamenta flava, Interspinous ligaments, Supraspinous ligament; ne: Cauda equina, Spinal dura
cut: -1 0 0 0
+ jo: Intervertebral disc L4-L5 | Intervertebral disc L4/L5
a-133-6 | The pinned structure bulges backwards and to one side. Name the nerve root usually trapped, and the movement of the foot that is weak. | l5 / 5 + dorsiflex / foot drop / toe / extens / up | The L5 root; dorsiflexion of the foot and big toe. | The root that leaves below is the one trapped. L5/S1 disease traps S1 and reduces the ankle reflex.
a-133-5 | Name the two parts of the pinned structure, from the inside out. | nucleus / pulposus + annulus / anulus / fibrosus | The nucleus pulposus and the annulus fibrosus. | The gel spreads load evenly. It loses water with age, so we become shorter.
+ jo: Ligamenta flava | Ligamentum flavum
y2-221-14 | A needle passes the pinned structure with a sudden loss of resistance. Name the space it has entered. | epidural / extradural / peridural | The epidural space. | Order for lumbar puncture: skin, supraspinous and interspinous ligaments, ligamentum flavum, epidural space, dura, arachnoid.
+ ne: Cauda equina | Cauda equina
y2-221-14 | At which vertebral level does the spinal cord end in an adult, and between which vertebrae is a lumbar puncture done? | l1 / l2 / 1 + 3 / 4 / 5 | L1 to L2; between L3 and L4 (or L4 and L5). | The nerve roots float away from the needle. L4 is level with the iliac crests.
+ jo: Posterior longitudinal ligament | Posterior longitudinal ligament
a-133-6 | How does the pinned structure affect the direction in which discs bulge? | lateral / side | It strengthens the midline, so discs usually bulge backwards and to the side. | The anterior longitudinal ligament is broader, and resists bending backwards.

= atlas-axis | Upper neck bones, from behind and above | neuro | 160 35 |
whole: sk: @neck
frame: sk: Atlas (C1), Axis (C2), Vertebra C3
show: sk: Atlas (C1), Axis (C2), Vertebra C3, Vertebra C4
+ sk: Atlas (C1) | Atlas (C1)
a-133-7 | Name the movement of the head that takes place between the pinned bone and the skull. | nod / flex / yes | Nodding (flexion and extension). | It has no body and no spinous process. A burst fracture here is a Jefferson fracture.
+ sk: Axis (C2) | Axis (C2) | | .44 .1
a-133-7 | Name the movement that takes place between the pinned bone and the one above, and the ligament that holds its peg in place. | rotat / shak / turn / no + transverse / cruciate | Rotation (shaking the head); the transverse ligament of the atlas. | The ligament can weaken in rheumatoid arthritis, so take care when intubating.

= back-deep | Deep muscles of the back, from behind | neuro | 180 0 | w 480 h 800
whole: sk: @body
frame: sk: @tspine, @lspine, Sacrum
show: sk: @spine, @ribsall, @pelvis, Occipital bone, Temporal bone!; mu: Iliocostalis lumborum muscle!, Iliocostalis thoracis muscle!, Longissimus thoracis muscle!, Spinalis thoracis muscle!, Longissimus colli muscle!, Splenius capitis muscle!, Multifidus lumborum muscle!
+ mu: Longissimus thoracis muscle | Longissimus (erector spinae) | m-longissimus
a-133-9 | Name the branches of the spinal nerves that supply the pinned muscle, and its action when both sides work together. | posterior / dorsal + exten / straight | The posterior (dorsal) rami; extension of the spine. | One side alone bends the trunk to that side.
+ mu: Splenius capitis muscle | Splenius capitis | m-splenius-capitis
a-133-7 | X | extend / extens + turn / rotat / head / neck | Extension of the head and neck; acting alone, it turns the face to the same side. | Sternocleidomastoid turns the face to the opposite side.

= spinal-nerve | Spinal nerve roots at one level, from the front, bones removed | neuro | 25 5 | fn .02 pad .1 fo 1
whole: [uncut] [tight] sk: @spine, @pelvis, @ribsall, @skull, Mandible
frame: ne: Posterior root of spinal nerve!, Anterior root of spinal nerve!, Spinal ganglion!
show: ne: Posterior root of spinal nerve!, Anterior root of spinal nerve!, Spinal ganglion!, White matter of spinal cord
cut: 0 1 0 140.9; 0 -1 0 -138.4
+ ne: Spinal ganglion | Spinal (dorsal root) ganglion
a-109-4 | Name the type of nerve cell in the pinned structure, and the virus that lies dormant in it after chickenpox. | sensory / afferent + varicella / zoster / vzv | Sensory neurones; varicella zoster virus. | Shingles follows the dermatome of the ganglion. | was: Name the type of nerve cell in the pinned structure, and the virus that lies dormant here after chickenpox.
+ ne: Anterior root of spinal nerve | Anterior (ventral) root
a-109-8 | Name the part of the reflex arc carried by the pinned structure, and what happens to the tendon reflex if it is cut. | motor / efferent + lost / absent / reduced / gone | The motor (efferent) limb; the reflex is lost. | Roots join just beyond the ganglion to form the mixed spinal nerve.
