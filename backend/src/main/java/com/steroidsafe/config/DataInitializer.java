package com.steroidsafe.config;

import com.steroidsafe.entity.Difficulty;
import com.steroidsafe.entity.QuizQuestion;
import com.steroidsafe.entity.Role;
import com.steroidsafe.entity.User;
import com.steroidsafe.entity.VerificationStatus;
import com.steroidsafe.repository.QuizQuestionRepository;
import com.steroidsafe.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final QuizQuestionRepository quizQuestionRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final String adminName;
    private final String adminEmail;
    private final String adminPassword;

    public DataInitializer(
        QuizQuestionRepository quizQuestionRepository,
        UserRepository userRepository,
        PasswordEncoder passwordEncoder,
        @Value("${app.initial-admin.name:SteroidSafe Administrator}") String adminName,
        @Value("${app.initial-admin.email:}") String adminEmail,
        @Value("${app.initial-admin.password:}") String adminPassword
    ) {
        this.quizQuestionRepository = quizQuestionRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.adminName = adminName;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
    }

    @Override
    public void run(String... args) {
        seedQuizQuestionsIfEmpty();
        bootstrapInitialAdminIfConfigured();
    }

    private void bootstrapInitialAdminIfConfigured() {
        if (adminEmail == null || adminEmail.isBlank() || adminPassword == null || adminPassword.isBlank()) {
            log.info("INITIAL_ADMIN_EMAIL / INITIAL_ADMIN_PASSWORD not set; skipping initial admin bootstrap.");
            return;
        }
        String normalizedEmail = adminEmail.trim().toLowerCase();
        if (userRepository.existsByEmail(normalizedEmail)) {
            log.info("Initial admin account already exists for {}.", normalizedEmail);
            return;
        }
        User admin = new User();
        admin.setFullName(adminName.trim().isEmpty() ? "SteroidSafe Administrator" : adminName.trim());
        admin.setEmail(normalizedEmail);
        admin.setPasswordHash(passwordEncoder.encode(adminPassword));
        admin.setAgeGroup("25–34");
        admin.setOccupation("Administrator");
        admin.setCity("System");
        admin.setRole(Role.ADMIN);
        admin.setVerificationStatus(VerificationStatus.APPROVED);
        userRepository.save(admin);
        log.info("Initialized first ADMIN account from environment variables for {}.", normalizedEmail);
    }

    private void seedQuizQuestionsIfEmpty() {
        if (quizQuestionRepository.count() > 0) {
            return;
        }
        List<QuizQuestion> questions = List.of(
            // BEGINNER (8)
            new QuizQuestion("Steroid Basics", "What are anabolic-androgenic steroids primarily modeled after?",
                "Natural vitamins found in leafy greens", "The male sex hormone testosterone",
                "Water-soluble minerals in sports drinks", "Digestive enzymes produced in the stomach",
                "B", "Anabolic-androgenic steroids are synthetic substances related to testosterone.", Difficulty.BEGINNER),
            new QuizQuestion("Steroid Basics", "Which statement best describes the difference between medical steroid use and misuse?",
                "There is no difference; all steroid use is identical",
                "Medical use is prescribed and monitored by a clinician for a specific condition",
                "Misuse only happens if someone skips cardio workouts",
                "Medical use is solely for winning athletic competitions",
                "B", "Legitimate medical treatment involves clinical prescription and monitoring, unlike unsupervised misuse.", Difficulty.BEGINNER),
            new QuizQuestion("Health Risks", "Which body system can be strained when anabolic steroids are misused outside medical care?",
                "Only the fingernails",
                "Multiple systems including heart, liver, hormonal, and mental health",
                "Only the sense of taste",
                "None if the person drinks enough water",
                "B", "Non-medical misuse is associated with potential cardiovascular, liver, hormonal, reproductive, skin, and mental-health risks.", Difficulty.BEGINNER),
            new QuizQuestion("Myths and Misconceptions", "Is rapid muscle growth automatically a sign of better overall health?",
                "Yes, bigger muscles always equal healthier organs",
                "Yes, as long as it happens in less than one month",
                "No, overall health also depends on heart, liver, hormone, and mental well-being",
                "No, because strength training is unhealthy",
                "C", "Appearance alone does not reflect internal health markers such as blood pressure, cholesterol, or organ health.", Difficulty.BEGINNER),
            new QuizQuestion("Safe Fitness", "Which combination best supports sustainable, natural fitness progress?",
                "Overtraining every day with minimal sleep",
                "Structured training, balanced nutrition, hydration, and adequate recovery",
                "Skipping meals to lose weight rapidly",
                "Copying extreme routines from unverified online accounts",
                "B", "Safe fitness relies on progressive training, balanced nutrition, hydration, and recovery.", Difficulty.BEGINNER),
            new QuizQuestion("Safe Fitness", "Why are rest days important in a weekly workout plan?",
                "They stop you from ever getting stronger",
                "They give muscles, joints, and the nervous system time to repair and adapt",
                "They are only needed for professional athletes",
                "They replace the need to drink water",
                "B", "Recovery periods allow tissues to rebuild stronger and help reduce overtraining and injury risk.", Difficulty.BEGINNER),
            new QuizQuestion("Health Awareness", "Which source is generally the most trustworthy for learning about steroid health risks?",
                "Anonymous gym locker-room rumors",
                "Sponsored influencer posts selling quick results",
                "Recognized health authorities like WHO, NHS, NIH, or a licensed doctor",
                "Comment sections on social media videos",
                "C", "Public-health agencies and licensed clinicians rely on peer-reviewed medical evidence.", Difficulty.BEGINNER),
            new QuizQuestion("Myths and Misconceptions", "Can SteroidSafe diagnose a medical condition or replace a doctor?",
                "Yes, through its quiz score", "Yes, if you fill out the feedback form",
                "No, it is strictly an educational awareness platform", "Only for gym enthusiasts",
                "C", "SteroidSafe provides educational awareness only and never replaces professional medical care.", Difficulty.BEGINNER),

            // INTERMEDIATE (8)
            new QuizQuestion("Health Risks", "How is anabolic steroid misuse commonly associated with cholesterol levels?",
                "It lowers LDL and raises HDL cholesterol",
                "It is linked to lower HDL (good) and higher LDL (bad) cholesterol",
                "It completely removes cholesterol from the bloodstream",
                "It has no known relationship with blood lipids",
                "B", "Misuse is frequently associated with unfavorable shifts lowering HDL and raising LDL.", Difficulty.INTERMEDIATE),
            new QuizQuestion("Health Risks", "Why does introducing external anabolic hormones affect natural hormone production?",
                "The body stops producing hormones permanently after a single meal",
                "It disrupts internal feedback loops, signaling the body to reduce its own production",
                "External hormones turn directly into carbohydrates",
                "It doubles natural hormone production forever",
                "B", "Excess external hormones interfere with endocrine feedback loops and suppress natural signaling.", Difficulty.INTERMEDIATE),
            new QuizQuestion("Health Risks", "Which emotional or psychological change has been associated with steroid misuse in some individuals?",
                "Guaranteed calm and zero stress at all times",
                "Mood swings, irritability, anxiety, or low mood during withdrawal",
                "Elimination of all body-image concerns",
                "Improved memory for every single person",
                "B", "Hormonal shifts can influence brain chemistry and emotional regulation.", Difficulty.INTERMEDIATE),
            new QuizQuestion("Health Risks", "Which group is particularly vulnerable to premature closure of bone growth plates from unprescribed steroid use?",
                "Retired endurance runners", "Adolescents whose bones are still actively growing",
                "Adults who walk for 30 minutes daily", "People who stretch after workouts",
                "B", "Excess external hormones during adolescence can trigger early closure of bone growth plates.", Difficulty.INTERMEDIATE),
            new QuizQuestion("Myths and Misconceptions", "How do prescribed corticosteroids (such as asthma inhalers) compare to anabolic-androgenic steroids?",
                "They are the exact same compound",
                "They are distinct drug classes with different purposes and risk profiles",
                "Asthma inhalers cause rapid muscle growth",
                "Neither requires medical guidance",
                "B", "Corticosteroids reduce inflammation and differ chemically and functionally from anabolic-androgenic steroids.", Difficulty.INTERMEDIATE),
            new QuizQuestion("Health Awareness", "Which factor commonly contributes to steroid misuse among young adults and college students?",
                "Accurate health education from qualified doctors",
                "Social media ideals, peer pressure, and desire for rapid physical results",
                "Getting 8 hours of quality sleep every night",
                "Tracking balanced meals and hydration",
                "B", "Online comparisons, peer norms, and impatience for quick results often drive risky choices.", Difficulty.INTERMEDIATE),
            new QuizQuestion("Safe Fitness", "What does progressive training mean in safe fitness education?",
                "Lifting the heaviest possible weight on your first day",
                "Gradually and safely increasing training challenge as technique and strength improve",
                "Ignoring pain and pushing through injuries",
                "Changing random exercises every hour",
                "B", "Progressive training applies manageable workload increases over time with good form and recovery.", Difficulty.INTERMEDIATE),
            new QuizQuestion("Health Risks", "Why might liver strain from certain oral anabolic steroids go unnoticed at first?",
                "Because liver stress never affects health",
                "Because early liver enzyme or tissue changes often produce no obvious symptoms",
                "Because gym lighting hides all internal signs",
                "Because drinking coffee reverses liver damage instantly",
                "B", "Early liver strain is often asymptomatic and detected only via clinical blood work.", Difficulty.INTERMEDIATE),

            // ADVANCED (8)
            new QuizQuestion("Steroid Basics", "Why is it inaccurate to claim that every person experiences identical risks from anabolic steroid misuse?",
                "Risks only depend on gym membership cost",
                "Health outcomes vary by substance, duration, age, sex, genetics, and underlying health",
                "Only people who skip stretching experience risks",
                "Everyone is completely immune after age 21",
                "B", "Individual variability strongly shapes potential risks and outcomes.", Difficulty.ADVANCED),
            new QuizQuestion("Health Risks", "Which reproductive effect can occur in females exposed to non-medical anabolic-androgenic steroids?",
                "Menstrual irregularities and certain androgenic changes such as voice deepening",
                "Guaranteed protection from hormonal disruption",
                "Improved bone growth plate flexibility",
                "No interaction with endocrine signaling",
                "A", "Excess androgens can disrupt menstrual cycles and cause virilizing effects, some of which may persist.", Difficulty.ADVANCED),
            new QuizQuestion("Health Risks", "What is gynecomastia in the context of anabolic steroid misuse?",
                "A cardiovascular warm-up exercise",
                "Enlargement of breast tissue in males due to altered hormone ratios and estrogen conversion",
                "A type of balanced recovery snack",
                "An indicator of optimal tendon flexibility",
                "B", "Excess androgens can convert into estrogenic compounds, stimulating male breast-tissue changes.", Difficulty.ADVANCED),
            new QuizQuestion("Health Risks", "How can structural heart changes such as left ventricular enlargement affect health over time?",
                "They always guarantee a lower resting heart rate with zero risk",
                "They may impair efficient pumping and elevate long-term cardiovascular risk",
                "They exclusively strengthen the skin barrier",
                "They occur only from eating too many vegetables",
                "B", "Thickening or enlargement of the main pumping chamber can reduce efficiency and increase cardiac risk.", Difficulty.ADVANCED),
            new QuizQuestion("Health Awareness", "Which psychological pattern can make stopping non-medical steroid use harder for some individuals?",
                "Fear of losing muscle size tied to body-image distress alongside withdrawal mood changes",
                "Over-reliance on eating fruit and whole grains",
                "Sleeping eight hours regularly",
                "Consulting a sports physician annually",
                "A", "Body-image distress combined with fatigue or low mood during rebound can reinforce continued use.", Difficulty.ADVANCED),
            new QuizQuestion("Myths and Misconceptions", "Why should gym-goers remain cautious about poorly regulated online muscle-building supplements?",
                "All supplements are automatically approved as prescription drugs everywhere",
                "Some unverified products have contained undeclared or prohibited substances",
                "Supplements can never interact with medications",
                "Expensive packaging guarantees clinical safety",
                "B", "Poorly regulated supplements occasionally contain inaccurate labels or undisclosed ingredients.", Difficulty.ADVANCED),
            new QuizQuestion("Safe Fitness", "In a balanced nutrition approach, what role do carbohydrates play for active individuals?",
                "They are toxic and must be eliminated completely",
                "They provide primary energy to fuel workouts and replenish muscle glycogen",
                "They only affect hair growth",
                "They replace the need for protein and hydration",
                "B", "Whole-food carbohydrates fuel exercise and help restore muscle glycogen alongside protein and fats.", Difficulty.ADVANCED),
            new QuizQuestion("Health Awareness", "What is the most responsible first step if a friend discloses concerning symptoms from unprescribed steroid use?",
                "Search anonymous forums for guesswork remedies",
                "Shame or lecture them until they stop talking",
                "Listen without judgment and encourage confidential evaluation by a qualified healthcare professional",
                "Advise them to stop discussing it permanently",
                "C", "Supportive, non-judgmental encouragement helps people seek safe, confidential clinical care.", Difficulty.ADVANCED)
        );

        quizQuestionRepository.saveAll(questions);
        log.info("Seeded {} quiz questions into database.", questions.size());
    }
}
