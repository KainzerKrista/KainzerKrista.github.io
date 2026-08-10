// This script contains all the project page data 

const projectPages = {
    // "website": {
    //     title: "Portfolio Website",
    //     company: "Personal Project",
    //     role: "",
    //     skillsAndTools: ["JavaScript", "HTML", "CSS", "Data-Driven UI"],

    //     bannerImage: "Assets/Projects/",

    //     summary: {
    //         text: "",
    //         images: [
    //             {
    //                 src: "Assets/Projects/",
    //                 alt: ""
    //             },
    //             {
    //                 src: "Assets/Projects/",
    //                 alt: ""
    //             }
    //         ]
    //     },

    //     keyFeatures: [
    //         {
    //             title: "Data Driven Project Pages",
    //             text: "Created a reusable project page system that loads project information from JavaScript data instead of requiring a separate hardcoded HTML file for every project.",
    //             problem: "As my portfolio grew, manually building a unique page for every project would have made the website harder to maintain. Any layout change would need to be repeated across multiple pages, increasing the chance of inconsistencies.",
    //             technicalBreakdown: [
    //                 {
    //                     heading: "Project Data Structure",
    //                     text: `Each project is stored as an object inside project-data.js. The object contains values such as the project title, role, company, release date, skills, summary, key features, technical breakdowns, images, and links. This keeps the content separate from the layout, making it easier to update project information without editing the HTML structure directly.`,
    //                 },
    //                 {
    //                     heading: "Project Page Template",
    //                     text: "The JavaScript checks whether optional content exists before displaying it. For example, if a project does not have a release date, images, top links, or technical breakdown sections, those parts of the page can be hidden automatically. This makes the project page flexible because not every project needs to follow the exact same content format.",
    //                 }
    //             ],
    //         },
    //         {
    //             title: "Responsive Layout and Styling",
    //             text: "Created a dynamic and responsive layout for ",
    //             problem: " ",
    //             technicalBreakdown: "",
    //             images: [{src: "Assets/Projects/", alt: "Image"}]
    //         }
    //     ],
    // },
    "render-automation": {
        title: "Render Automation",
        company: "RealTime",
        role: "Junior Software Developer",
        skillsAndTools: ["C++", "Python", "Unreal Engine", "Deadline Thinkbox", "TeamCity", "Plastic SCM"],
        timeSpent: "14 months",

        bannerImage: "Assets/Projects/RealTime/RealTimeLogo.svg",

        topLinks: [
            {
                text: "RealTime Automotive",
                href: "https://realtimeuk.com/automotive/"
            }
        ],

        summary: {
            text: "I contributed to Research and Development projects focused on building Unreal Engine plugins and automated systems within the rendering pipeline.\n \nI developed an Unreal Engine plugin widget that takes variant data and generates a data sheet for rendering submission.\n \nI created an internal Microsoft Teams Bot that notifies users updates on their submissions. This Bot watches render progress in Deadline Thinkbox and build statuses on TeamCity.\n \nI assisted on feature updates to the 3D configurators on Singer.\n \nI was responsible for setting up and maintaining configurators in TeamCity. These configurators mainly built projects, updated projects hosted internally, and handles the internal bot system.\n \nI helped migrate all internal projects from Plastic SCM to Plastic On-Premise. I became the designated person to handle issues relating to Plastic On-Premise.",
            images: [
                {
                    src: "Assets/Projects/RealTime/TeamOne_RealTime.png",
                    alt: "Lexus Configurator Image"
                }
            ]
        },

        keyFeatures: [
            {
                title: "Render Pipeline Automation",
                text: "Automated setup steps for rendering submissions.",
                problem: "With tons of data variants of a vehicle, artists need to render each variant combinations. These repeatitive steps takes up time and effort. Artists needed a simpilier way to submit render data more efficiently.",
                technicalBreakdown: [
                    {
                        text: "The render automation pipeline was built around a data-driven Unreal Engine workflow that connected vehicle variant data, Movie Render Queue, the AWS MoviePipelineDeadline plugin, and Thinkbox Deadline."
                    },
                    {
                        heading: "Preparing Render Submission",
                        text: `In Unreal Engine, where data tables and structures were used to define render-related data such as vehicle variants, material options, render configuration values, naming information, and submission settings. 
                            Once the user configured the render setup through the Unreal editor widget, the tool collected the selected variant, material, and render settings. Automation scripts then generated structured vehicle variant JSON files and data variant JSON files. These JSON files acted as the main handoff between the Unreal-side configuration data and the external render submission process.`
                    },
                    {
                        heading: "Deadline Executor",
                        text: `A custom Deadline executor script was then generated from scratch to handle this data. The custom executor script held the selected variant data and used it to build the correct Movie Render Queue jobs for submission. Using the Movie Render Queue plugin API, render jobs are generated with the matched sequence, map, render settings, frame range, output path, and naming format to the selected vehicle configuration. Then, AWS MoviePipelineDeadline plugin was used as the bridge between Unreal Engine's Movie Render Queue system and Thinkbox Deadline. The custom Deadline executor prepared the project-specific data needed for the Deadline submission, before passing the configured render queue through the Deadline remote execution process.`
                    },
                    {
                        heading: "Deadline Thinkbox",
                        text: "Thinkbox Deadline then handled the render farm execution. Each submitted job could be processed using the generated variant data, allowing multiple vehicle configurations and render outputs to be submitted in a more automated and repeatable way."
                    },
                    {
                        text: `This separated the pipeline into clear stages. This made the workflow easier to maintain, reduced repeated manual setup, and allowed the render process to be adapted for different projects.`,
                        images: [{src: "Assets/Projects/RealTime/Automation_FlowChart.svg", alt: "Image"}]

                    }
                ]
                // AWS MoviePipelineDeadline Plugin, MovieRenderQueue Plugin, Blueprint widgets, Data Table, structures, made own executor
            },
            {
                title: "Auto Bot",
                text: "Developed a Microsoft Teams bot that watches render farm and TeamCity build processes, and notifies users on their submissions.",
                problem: "Rendering submissions to Deadline Thinkbox and project builds on TeamCity are triggered through other programs. Users would need to open and watch their submission for fail or succcessful events. During busy work hours, users may get distracted and forget about their submissions.",
                technicalBreakdown: [
                    {
                        text:"The TeamsBot was designed as a custom internal pipeline notification bot that connected Microsoft Teams, TeamCity, and Thinkbox Deadline through a Python-based service.",
                    },
                    {
                        heading: "Set Up",
                        text: `The bot was first configured in Microsoft Teams Developer Portal, where the Teams app, bot identity, permissions, and messaging endpoint were set up. The endpoint pointed to a public ngrok URL, which forwarded incoming Teams messages to the local Python server during development.
                            The local bot service was built in Python and ran through a Flask app. This server exposed routes for Teams messages and internal pipeline updates, including endpoints such as /api/messages for Teams communication and a separate update endpoint for build or render status notifications.`
                    },
                    {
                        heading: "TeamCity",
                        text: `The bot received build-related updates when a build was triggered, entered the queue, started running, completed, or failed. The TeamCity data was passed into the bot service, where it was formatted into a clear Teams message containing the build status, project/build name, and any useful context for the user.`
                    },
                    {
                        heading: "Deadline",
                        text: `A monitoring script watched render job status changes. When a Deadline job started, failed, or finished, the script collected the relevant job data and sent it to the bot service. The bot then pushed a notification into Microsoft Teams so users could track render progress without manually checking Deadline Monitor.`
                    },
                    {
                        text: `This improved visibility over builds and render jobs by sending important status changes directly into Microsoft Teams, reducing the need for users to repeatedly check TeamCity or Deadline manually.`,
                        images: [{src: "Assets/Projects/RealTime/TeamsBot_Warning.png", alt: "Microsoft Teams Bot Warning Snippet"},{src: "Assets/Projects/RealTime/TeamsBot_BothStatus.png", alt: "Microsoft Teams Bot Status Snippet"} ]

                    }
                ]
            },
            {
                title: "Pixel Streaming",
                text: "Pixel streaming setup for internal web hosting demo projects.",
                technicalBreakdown: [
                    {
                        text: "The Pixel Streaming workflow was designed around a TeamCity build chain. The goal was to allow a project build to be packaged, deployed, and launched for Pixel Streaming without users needing to manually copy files, restart servers, or run command line launch commands. The setup connected Plastic SCM, TeamCity, Unreal Engine packaging, Pixel Streaming server tools, and a scheduled launch process for the packaged executable.",
                    },
                    {
                        heading: "Plastic SCM Trigger",
                        text: "The workflow started from a Plastic SCM check-in comment. When a user submitted a changeset containing a specific trigger phrase, such as [Enable PixelStreaming], TeamCity detected the change and started the Pixel Streaming build pipeline."
                    },
                    {
                        heading: "TeamCity Build Chain",
                        text: `Each stage of the Pixel Streaming process is split into multiple configurations to be handled separately.
                        The first configuration handled the Unreal project build and packaging step. Once the packaged build was created, a finish build trigger started the next configuration responsible for preparing or hosting the Pixel Streaming server environment. Lastly, another configuration launched the packaged executable.`
                    },
                    {
                        heading: "Build Deployment",
                        text: "After the Unreal project was packaged, a deployment script prepared the output location for the Pixel Streaming build. The script stopped any existing running version of the project executable, cleared the previous deployed build, copied the newly packaged build into the deploy directory, and verified that the expected project executable existed. The deployment step used values such as the project name, packaged game build directory, and deploy directory so the same script could be reused for different project builds."
                    },
                    {
                        heading: "Pixel Streaming Server Hosting",
                        text: "A separate TeamCity configuration handled the Pixel Streaming server side. This included starting or restarting the required Pixel Streaming web/signalling services, such as the Node/NPM-based server tools used by Unreal Pixel Streaming. The setup also involved TURN/signalling server work so that users could connect to the streamed Unreal application through a browser. This allowed the streamed executable to register with the signalling server while users accessed the stream from a separate web-facing page."
                    },
                    {
                        heading: "Launch Executable",
                        text: "The final TeamCity configuration launched the packaged Unreal executable with the required Pixel Streaming command line arguments. Instead of simply opening the executable directly inside the TeamCity build step, the workflow used a scheduled task style launch so the streamed application could run interactively and continue running after the build step completed. Using a stable Pixel Streaming ID helped prevent confusing autogenerated streamer IDs and made it easier to identify the correct streamed instance."
                    },
                    {
                        text: "The workflow reduced manual setup, made Pixel Streaming launches more consistent, and gave the team a clearer build chain for preparing browser-accessible Unreal applications"
                    }
                ]
            },
            {
                title: "Configurators",
                text: "Assisted in creating and updating features on 3D automotive configurators using C++ and visual scripting.",
            },
            {
                title: "Plastic SCM migration",
                text: "Assisted with migrating all automotive projects from Plastic SCM to Plastic On-Premise, as well as assisting users with migration issues.",
            }
        ],

        result: {
            text: "The project improved workflow consistency and reduced repeated manual setup. It also made the pipeline easier to maintain, document, and adapt for future projects.",
            images: [{src: "Assets/Projects/RealTime/TeamOne_RealTime.png", alt: "Car Snippet"}]
        }
    },
    "dialogue-editor": {
        title: "Dialogue Editor",
        company: "University Thesis Project",
        role: "Researcher and Developer",
        skillsAndTools: ["C#", "UI", "UX", "Unity"],
        timeSpent: "~5 Months",

        bannerImage: "Assets/Projects/DialogueEditor/ExpectedBannerImg.AVIF",

        topLinks: [
            {
                text: "Thesis",
                href: ""
            },
            {
                text: "Github",
                href: "https://github.com/KainzerKrista/IndividualResearchProject"
            }
        ],

        summary: {
            text: "I developed a plugin for Unity that allows users to create and maintain game dialogues and events.\n \nI created a design framework using different design theories.\n \nI researched existing built-in tools and plugins for dialogue creation in Unity.",
            images: [
                {
                    src: "Assets/Projects/DialogueEditor/ExpectedBannerImg.avif",
                    alt: "Editor Image"
                }
            ]
        },

        keyFeatures: [
            {
                title: "Design Framework",
                text: "The design framework explores Unity\'s limitations in creating dialogue systems and narrative structure types. This builds a better understanding of user needs for dialogue creation in Unity. The Design is made of three design theories including, Norman\'s Design of Everyday Things, Maslow\'s Hierarchy of Needs, and Gestalt\'s Laws.",
                problem: "Currently, creating dialogue in Unity involves various steps with some programming knowledge. Users with little programming or video game development experience may find it difficult to set up and manage dialogue in Unity. Unity\'s existing dialogue interface makes it difficult to track and manage large amounts of dialogue, especially for branching narrative structures.",
                technicalBreakdown: [
                    {
                        heading: "Norman\'s Design of Everyday Things",
                        text: "Norman\'s theory discusses human-centred design thinking by balancing emotional satisfaction and functionality. This project takes every principle into consideration, including feedback, conceptual models, affordance, mapping, and signifiers."
                    },
                    {
                        heading: "Maslow\'s Hierarchy of Needs",
                        text: "Extending Maslow\'s Hierarchy of Needs with the use of converging perspectives. This theory consists of principles for improving user-experiences in human-computer interaction. It uses the concepts of Usefulness, Usability, and Desirability."
                    },
                    {
                        heading: "Gestalt\'s Laws",
                        text: "Gestalt\'s theories highlight the importance of pattern recognition and structures to create meaningful design decisions. In this project, the Laws of Similarity, Continuation, Figure-Ground, and Simplicity were used."
                    },
                    {
                        text: "A design framework was created using these theories and comparing them against Unity\'s current dialogue creation interface. As a result, the editor consists of a graph editor, blackboard window, mini maps, and tabs to organise each dialogue file.",
                        images: [{src: "Assets/Projects/DialogueEditor/EditorImg.avif", alt: "Dialogue Editor Snippet"}]
                    }   
                ]
            },
            {
                title: "Graph Node Editor",
                text: "Graph nodes can help showcase the flow of dialogue",
                problem: "Currently, creating dialogue in Unity involves various steps with some programming knowledge. Users with little programming or video game development experience may find it difficult to set up and manage dialogue in Unity. Unity\'s existing dialogue interface makes it difficult to track and manage large amounts of dialogue, especially for branching narrative structures.",
                technicalBreakdown: [
                    {
                        text: "The dialogue editor plugin is created using Unity GraphView. In the graph editor, users can create a network of nodes with branching paths. There are three types of nodes.",
                    },
                    {
                        heading: "1. Speaker Nodes",
                        text: "This node sets the information of a speaker. This could be any character that does not require a response option. It sets the character name, sprite, type, and dialogue."
                    },
                    {
                        heading: "2. Response Nodes",
                        text: "This node sets the information of a response. This is used for character dialogue selection for players. This node usually influences the branching narratives or triggers an event upon choosing a response. It sets the character name, sprite, type, and dialogue options."
                    },
                    {
                        heading: "3. Outcome Nodes",
                        text: "This node checks for variables to see if a requirement is met before proceeding through the nodes following them. These nodes contain variables from the blackboard window."
                    },
                    {
                        images: [{src: "Assets/Projects/DialogueEditor/DialogueNodeImg.avif", alt: "Dialogue Editor Snippet"}]
                    }   
                ]
            },
            {
                title: "Blackboard Window",
                text: "The blackboard window is used to create and edit variables used within the dialogue system. This includes strings, floats, integers, and booleans. These variables are called \"Stage Setters\" and used within the Outcome Nodes.",
                problem: "In Unity\'s current setup, users need to use the editor window and C# to handle dialogue events.",
                technicalBreakdown: [{text: "The blackboard window allows users to add and set variables through a button with a dropdown menu. After creating a variable, users are able to drag and drop the variable into the graph to create an Outcome Node.", images: [{src: "Assets/Projects/DialogueEditor/BlackboardImg.avif", alt: "Dialogue Editor Blackboard"}]}],
            }
        ]
    },
    "fable": {
        title: "Fable",
        company: "Playground Games",
        role: "Associate Technical Designer",
        skillsAndTools: ["C++", "Visual Scripting", "IMGUI", "In-House Engine"],
        releaseDate: "2027",
        timeSpent: "12 Months",

        bannerImage: "Assets/Projects/Fable/Fable_NewBanner.jpg",

        topLinks: [
            {
                text: "Trailer 2023",
                href: "https://www.youtube.com/watch?v=x_03JQUc9Ao&pp=ygUNZmFibGUgdHJhaWxlcg%3D%3D"
            },
            {
                text: "Gameplay Teaser",
                href: "https://www.youtube.com/watch?v=4zItAC-0m_E"
            }
        ],

        summary: {
            text: `I worked mostly within Gameplay by scripting building blocks using C++ and visual scripting in the in-house game engine.
                I created IMGUI debugging menus to help designers test prototyping features quickly.
                I worked alongside the AI team on behaviour trees.
                I created and mantained written documentations.`,
            images: [
                {
                    src: "Assets/Projects/Fable/FableBanner.jpg",
                    alt: "Fable Fireball Banner"
                }
            ]
        },

        keyFeatures: [
            {
                title: "Gameplay Combat",
                text: "",
                technicalBreakdown: [{images: [{src: "Assets/Projects/Fable/FableFireBall.avif", alt: "Fireball Snippet"}]}]
            },
            {
                title: "IMGUI Debug Menus",
                text: "",
                technicalBreakdown: [{images: [{src: "Assets/Projects/Fable/Fable_SocialInteraction.png", alt: "Social Interaction Snippet"}]}]
            },
            {
                title: "And more to share upon release!",
                technicalBreakdown: [{images: [{src: "Assets/Projects/Fable/Fable_Giant.png", alt: "Fable Giant Snippet"}]}]
            }
        ],
    },
    "fromage-fortress": {
        title: "Fromage Fortress",
        company: "University Group Project",
        role: "UI Designer and Programmer",
        skillsAndTools: ["C#", "UI", "UX", "Unity"],
        timeSpent: "~5 Months",

        bannerImage: "Assets/Projects/",

        topLinks: [
            {
                text: "Play Our Game",
                href: "https://coldsoupstudios.itch.io/fromage-fortress-v4-2"
            }
        ],

        summary: {
            text: "",
            images: [
                {
                    src: "Assets/Projects/",
                    alt: ""
                },
                {
                    src: "Assets/Projects/",
                    alt: ""
                }
            ]
        },

        keyFeatures: [
            {
                title: " ",
                text: " ",
                problem: " ",
                technicalBreakdown: "",
                images: [{src: "Assets/Projects/", alt: "Image"}]
            },
            {
                title: " ",
                text: " ",
                problem: " ",
                technicalBreakdown: "",
                images: [{src: "Assets/Projects/", alt: "Image"}]
            }
        ],

        result: {
            text: "",
            images: [
                {
                    src: "Assets/Projects/",
                    alt: "image"
                }
            ]
        }
    }
};



/* TEMPLATE
    "": {
        title: "",
        company: "",
        role: "",
        skillsAndTools: [""],
        timeSpent: "",

        bannerImage: "Assets/Projects/",

        topLinks: [
            {
                text: "",
                href: ""
            }
        ],

        summary: {
            text: "",
            images: [
                {
                    src: "Assets/Projects/",
                    alt: ""
                },
                {
                    src: "Assets/Projects/",
                    alt: ""
                }
            ]
        },

        keyFeatures: [
            {
                title: " ",
                text: " ",
                problem: " ",
                technicalBreakdown: "",
                images: [{src: "Assets/Projects/", alt: "Image"}]
            },
            {
                title: " ",
                text: " ",
                problem: " ",
                technicalBreakdown: "",
                images: [{src: "Assets/Projects/", alt: "Image"}]
            }
        ],

        result: {
            text: "",
            images: [
                {
                    src: "Assets/Projects/",
                    alt: "image"
                }
            ]
        },

        bottomLinks: [
            {
                text: "Back to Projects",
                href: "index.html#projectGallery"
            },
            {
                text: "Company Website",
                href: "https://www.realtimeuk.com/"
            }
        ]
    },
*/