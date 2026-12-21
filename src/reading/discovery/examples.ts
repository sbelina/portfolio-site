// Shared by the initial HTML and its interactive enhancement.
export const families=[
['Find','Find the right source','A search box and a directory look different. Both help someone locate a source, even if neither explains it.','Finder|Directory|Search|Index|Locator'],
['Check','Check a record','Each request asks whether a record meets a condition. Only some would also correct the record.','Validator|Audit|Flag|Matcher|Verifier'],
['Route','Reach the right person','A queue and a referral both move work to someone who can act. A reminder alone could leave ownership unchanged.','Intake|Transfer|Dispatch|Queue|Referral'],
['Explain','Make a rule understandable','Different formats help someone interpret a rule they already have. Finding the document is a separate task.','Glossary|Tutor|Guide|Example|Explainer'],
['Recall','Remember an obligation','Each prompt brings an existing commitment back into view. None has to choose the next owner.','Alert|Calendar|Reminder|Digest|Timer'],
['Draft','Start a document','Each tool helps produce a first version. Checking the finished document would answer a different need.','Outline|Template|Composer|Writer|Sketch'],
['Compare','Choose between options','The common task is evaluating alternatives against one another, even if a report could also explain each option.','Matrix|Contrast|Review|Shortlist'],
['Capture','Keep a usable record','These tools preserve something already said or seen. A transcript and a scan can serve the same purpose.','Scanner|Transcript|Notes|Archive']]
export const records=families.flatMap(([,,,items],g)=>items.split('|').map((word,j)=>({g,j,word,count:items.split('|').length})))
  .map((r,i) => ({...r, id:(i*17+3)%38}))
// Each entry elaborates one illustrative tool name. These are not project records.
export const requests=[
 ['Locate the current policy.','Look up the person responsible for a decision.','Retrieve a document from a phrase.','Jump straight to the right section.','Find my nearest service desk.'],
 ['Check that all fields are complete.','Check a set of expenses against a rule.','Flag a missing document before I send a file.','Confirm that two records refer to the same account.','Make sure the signature is valid.'],
 ['Send a new request to the right department.','Move this case to a specialist.','Assign a technician to a service call.','Put incoming work in front of the next available team.','Connect a customer to the right adviser.'],
 ['Explain an unfamiliar policy term.','Walk me through an eligibility rule.','Explain the exceptions in plain language.','Show me how the rule applies to a specific case.','Explain why a requirement applies.'],
 ['Tell me before a deadline passes.','Keep track of a scheduled review.','Bring an unfinished follow-up back to my attention.','Collect my outstanding commitments each morning.','Signal when it is time to check again.'],
 ['Give me a starting structure for my report.','Lay out the first version of a letter.','Start a response to this inquiry.','Turn my notes into a first draft.','Rough out a project brief.'],
 ['Weigh several options against one set of criteria.','Find the differences between two offers.','Evaluate the alternatives side by side.','Narrow these candidates down to a few options.'],
 ['Save a readable copy of a form.','Preserve the words of a meeting.','Record the decisions from a call.','Keep a copy of the final correspondence.']
]
export const contrasts=[
 ['Glossary','An index and a glossary can both list terms. One points to a source. The other explains a meaning.'],
 ['Search','Searching can find the file. Checking it asks whether something is missing.'],
 ['Reminder','A reminder brings a task back to mind. A referral changes who can act on it.'],
 ['Index','An index can locate a rule without telling anyone what it means.'],
 ['Queue','A queue can assign ownership. A reminder can leave the task with its current owner.'],
 ['Transcript','A transcript preserves what was said. A draft proposes what to say next.'],
 ['Audit','An audit can check a single record. Comparison needs at least two alternatives.'],
 ['Writer','A transcript preserves the conversation. A writing tool may create something new from it.']
]
