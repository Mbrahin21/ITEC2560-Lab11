const { GoogleGenAI } = require('@google/genai')

// these are the departments gemini is allowed to choose from
const departments = [
    'Accessibility Resources Center',
    'Academic Advising',
    'Basic Needs',
    'Campus Resources',
    'Counselling',
    'Financial Aid',
    'Student Health Clinic',
    'Registration',
    'Technology Support',
    'Tutoring and Academic Support',
    'Student Clubs'
]

// gemini reads the feedback and picks the best department
async function categorizeFeedback(comments) {

    // grabbing my key from the mac terminal, not github
    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    })

    // telling gemini to stick to our department list
    const prompt = `
You are sorting student feedback for a college.

Pick ONE department from this list:
${departments.join('\n')}

Student feedback:
${JSON.stringify(comments)}

Only return the exact department name.
No explanations.
`

    // sending the feedback to gemini
    const response = await ai.models.generateContent({
        // using the newer gemini model since the old one got retired
        model: 'gemini-3.5-flash-lite',
        contents: prompt
    })

    // cleaning up whatever gemini sends back
    const department = response.text?.trim()

    // making sure gemini didn't invent a department lol
    if (!departments.includes(department)) {
        throw new Error('Gemini returned an unknown department')
    }

    return department
}

module.exports = categorizeFeedback