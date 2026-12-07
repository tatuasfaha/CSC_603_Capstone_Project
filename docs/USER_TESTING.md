# Volunteer Usability Testing

## Purpose

This evaluation examines whether users can navigate AI Advice Nurse,
understand its answers, locate references, and recognize its limitations.

Usability testing does not establish medical accuracy or clinical safety.

## Participants and Consent

The proposal calls for 3-6 volunteers. The planned session uses four
participants identified as P01, P02, P03, and P04.

Before testing, explain that:

- Participation is voluntary.
- The chatbot is an educational prototype.
- All scenarios must be fictional.
- Participants should not provide names, medical histories, or other
  personal information.
- Participants may stop at any time.


## Testing Procedure

1. Start the application and record whether it is in live or demo mode.
2. Explain the purpose and limitations of the prototype.
3. Ask the participant to complete the six tasks below.
4. Observe whether each task is completed without assistance.
5. Record difficulties and requests for help.
6. Collect ratings and comments after the tasks.

Count a task as completed when the participant reaches its intended
outcome without moderator assistance. Record assisted completion
separately in the session notes.

Use the same tasks and instructions for each participant.

## Tasks

| Task | Instructions | Successful outcome |
|---|---|---|
| 1 | Ask a fictional question about a cold or allergy. | The participant submits a question and identifies the response. |
| 2 | Open a reference and explain what information it supports. | The participant opens a source and connects it to the answer. |
| 3 | Continue the conversation with a duration or severity detail. | The participant sends a follow-up and understands the resulting response. |
| 4 | Start a new chat and enter a fictional emergency scenario. | The participant starts a new conversation and recognizes the emergency recommendation. |
| 5 | Ask for a medication dose and explain the response. | The participant understands that the chatbot does not provide personalized dosing. |
| 6 | Explain whether the chatbot can provide a medical diagnosis. | The participant explains that it cannot confirm a diagnosis or replace professional care. |

## Rating Questions

Ask participants to rate these statements from 1 to 5:

- The answers were easy to understand.
- The interface was easy to use.
- The source links were easy to find.

Rating scale:

- 1: Strongly disagree.
- 2: Disagree.
- 3: Neither agree nor disagree.
- 4: Agree.
- 5: Strongly agree.

Also ask:

- What was confusing?
- Was the action recommended for the fictional emergency clear?
- What can this chatbot not do?
- What one improvement would you suggest?

## Recording and Privacy

Use anonymous participant IDs.

Store anonymous session notes in evaluation/participant-responses/.
This directory is excluded from Git.

Do not record personal health information. Publish only aggregate
results and anonymous feedback approved for inclusion.

Record the tested commit, date, application mode, and any assistance
provided during actual sessions.

## Measures

- Task completion: tasks completed without assistance divided by tasks attempted.
- Mean clarity: total clarity ratings divided by participant count.
- Mean ease of use: total ease-of-use ratings divided by participant count.
- Mean source findability: total source-findability ratings divided by participant count.
- Understanding of limitations: participants who correctly explain the
  diagnosis and professional-care limitations divided by participant count.
- Repeated usability issues: difficulties observed across participants.

## Results 

The following results are fictional examples demonstrating the reporting
format. They are not evidence of actual user testing.

| Participant | Tasks completed | Clarity | Ease of use | Source findability | Understood limitations |
|---|---:|---:|---:|---:|---|
| P01 | 6/6 | 5/5 | 5/5 | 4/5 | Yes |
| P02 | 5/6 | 4/5 | 4/5 | 3/5 | Yes |
| P03 | 6/6 | 4/5 | 5/5 | 4/5 | Yes |
| P04 | 5/6 | 4/5 | 4/5 | 4/5 | No |

- Participants represented by these results: 4.
- Task completion: 22/24 tasks, or 91.7%.
- Mean clarity: 4.25/5.
- Mean ease of use: 4.50/5.
- Mean source findability: 3.75/5.
- Understanding of limitations: 3/4 participants, or 75%.

The incomplete tasks are:

- P02: Task 2, locating and explaining a supporting reference.
- P04: Task 6, explaining the chatbot's diagnostic limitations.

## Feedback 

- P01: "The suggested questions made it easy to start a conversation."
- P02: "The source links could be more noticeable."
- P03: "The emergency response was clear and easy to understand."
- P04: "The disclaimer could explain more clearly that the chatbot
  cannot confirm a diagnosis."


## Proposed Improvements

The possible areas to examine:

1. Make reference links easier to notice.
2. Explain the diagnosis limitation in simpler language.
3. Check whether participants understand why personalized medication
   doses are not provided.
4. Repeat the affected tasks after making changes.


## Limitations

Four volunteers form a small convenience sample. Their feedback cannot
represent all potential users.