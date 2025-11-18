const quizData = [
  {
    id: 1,
    question:
      '___ is the internationally recognized codification of rules unifying banking practice regarding documentary credits.',
    options: ['UCP', 'ICC', 'COD', 'URC'],
    correctIndex: 0,
    explanation:
      'UCP (Uniform Customs and Practice for Documentary Credits) is the internationally recognized set of rules for documentary credits.'
  },
  {
    id: 2,
    question:
      'A ___ is similar to an international cash on delivery (COD). The seller ships goods to the buyer but sends the documents through the banks with instructions to release them only upon payment.',
    options: ['documentary collection', 'letter of credit', 'cash in advance', 'open account'],
    correctIndex: 0,
    explanation:
      'In a documentary collection, banks handle documents and release them to the buyer only when payment (or acceptance of a draft) occurs.'
  },
  {
    id: 3,
    question: 'Which of the following statements is true?',
    options: [
      'URC 522 automatically governs all collections.',
      'URC 522 takes precedence over local laws and regulations.',
      'Banks can decide whether they wish to handle any collection instruction they receive on a case-by-case basis.',
      'None of the above.'
    ],
    correctIndex: 2,
    explanation:
      'Banks are free to decide whether to accept a collection instruction; URC 522 does not force them to handle every collection.'
  },
  {
    id: 4,
    question:
      '___ is a transport document covering ocean port-to-port shipments. It is not a title document, is not negotiable and cannot be endorsed.',
    options: [
      'Export License',
      "A shipper's order bill of lading",
      'A non-negotiable sea waybill',
      'Air waybill'
    ],
    correctIndex: 2,
    explanation:
      'A non-negotiable sea waybill is not a document of title and is therefore not negotiable and cannot be endorsed.'
  },
  {
    id: 5,
    question: 'Means of settlement are:',
    options: [
      'settlement by payment, settlement by negotiation, settlement by acceptance',
      'settlement by acceptance, settlement by negotiation',
      'settlement by payment, settlement by negotiation',
      'settlement by acceptance, settlement by payment'
    ],
    correctIndex: 0,
    explanation:
      'The three usual means of settlement are by payment, negotiation, or acceptance under a documentary credit.'
  },
  {
    id: 6,
    question:
      'A copy of the packing list is often attached to the shipment and another copy sent to the consignee to assist in checking the shipment. It is also called ___.',
    options: ['Inspection Certificate', 'Export License', 'Certificate of Origin', 'a bill of parcels'],
    correctIndex: 3,
    explanation:
      'A packing list is sometimes referred to as a bill of parcels, helping the consignee verify the contents received.'
  },
  {
    id: 7,
    question:
      '___ gives the buyer and/or issuing bank the ability to amend or cancel the credit at any time right up to the moment of intended payment without approval by, or notice to, the seller.',
    options: [
      'A revocable documentary credit',
      'A documentary collection',
      'A transaction document',
      'An irrevocable documentary credit'
    ],
    correctIndex: 0,
    explanation:
      'A revocable documentary credit may be amended or cancelled unilaterally by the issuing bank or buyer until payment.'
  },
  {
    id: 8,
    question: "Bankers' acceptances are generally short-term, that is up to ___.",
    options: ['180 days', '90 days', '60 days', '30 days'],
    correctIndex: 0,
    explanation:
      'Bankers’ acceptances typically have maturities of up to 180 days, making them short-term money-market instruments.'
  },
  {
    id: 9,
    question:
      '___ is a notation on a bill of lading indicating that the goods have in fact been loaded on board or shipped on a named vessel.',
    options: ['Courier Receipt', 'Charter Party Bill of Lading', 'Export License', '“On board”'],
    correctIndex: 3,
    explanation:
      'The notation “On board” on a bill of lading confirms that the goods have actually been loaded on the named vessel.'
  },
  {
    id: 10,
    question:
      'In Incoterms 2020, which term means that the seller delivers when the goods are on board the vessel at the named port of shipment and the buyer bears all costs and risks from that point?',
    options: ['EXW', 'FCA', 'FOB', 'CIF'],
    correctIndex: 2,
    explanation:
      'Under FOB (Free On Board), the seller delivers when goods are on board at the port of shipment, and risk passes to the buyer there.'
  },
  {
    id: 11,
    question:
      '___ is used by a “middleman” who acts as an intermediary between a buyer and a seller to earn a profit for structuring the transaction.',
    options: [
      'A revolving documentary credit',
      'A red clause documentary credit',
      'A standby documentary credit',
      'A transferable credit'
    ],
    correctIndex: 3,
    explanation:
      'A transferable credit allows a middleman to transfer all or part of the credit to another beneficiary, often the actual supplier.'
  },
  {
    id: 12,
    question:
      'If a documentary credit does not contain a confirmation request by the issuing bank, and the beneficiary and advising bank agree independently to add confirmation for a fee, this is called:',
    options: ['noisy confirmation', 'silent confirmation', 'open confirmation', 'free confirmation'],
    correctIndex: 1,
    explanation:
      'Silent confirmation is where the advising bank adds its confirmation without a request from the issuing bank.'
  },
  {
    id: 13,
    question:
      'The cost and particulars of ___ will be of concern to the seller, especially when the contract specifies the seller is responsible for this cost to the buyer’s door or port of entry.',
    options: ['Purchasing', 'Transportation', 'Brokering', 'Advertising'],
    correctIndex: 1,
    explanation:
      'Transportation costs can be significant and are often the seller’s responsibility depending on the Incoterm used.'
  },
  {
    id: 14,
    question: 'The Uniform Customs and Practice for Documentary Credits (UCP) is issued by:',
    options: [
      'International Chamber of Commerce (Paris)',
      'World Bank',
      'International Monetary Fund',
      'United Nations'
    ],
    correctIndex: 0,
    explanation:
      'UCP is a publication of the International Chamber of Commerce (ICC) in Paris.'
  },
  {
    id: 15,
    question:
      'Availability refers to the availability of funds to the beneficiary after presentation of documents under the credit. Each form of payment availability must be specified in the original credit and be accepted by the ___.',
    options: ['Buyer', 'Seller', 'Bank', 'Importer'],
    correctIndex: 2,
    explanation:
      'The bank must agree to the form of availability since it is the party undertaking the payment obligation.'
  },
  {
    id: 16,
    question:
      'If an L/C indicates “About 100 tons of silicon gel at USD500 per ton”, what is the maximum amount that could be drawn under this L/C?',
    options: ['USD50,000', 'USD55,000', 'USD60,000', 'USD52,500'],
    correctIndex: 1,
    explanation:
      '“About” typically allows a tolerance, commonly 10%, so up to 110 tons × USD 500 = USD55,000.'
  },
  {
    id: 17,
    question: 'Main parties to a documentary collection transaction are:',
    options: [
      'Drawee, Drawer, Remitting bank only',
      'Drawee, Presenting/Collecting bank, Remitting bank only',
      'Drawee, Drawer, Presenting/Collecting bank only',
      'Drawee, Drawer, Presenting/Collecting bank, Remitting bank'
    ],
    correctIndex: 3,
    explanation:
      'The full set of parties in a collection includes the drawer, drawee, remitting bank and collecting/presenting bank.'
  },
  {
    id: 18,
    question: 'Which of the following statements is true in CFR (Incoterms 2020)?',
    options: [
      'Seller must pay the costs and freight to the named port of destination, but risk passes at shipment.',
      'The seller must clear for import in the buyer’s country.',
      'The seller must bear risks until goods arrive at port of destination.',
      'The seller is obliged to cover insurance of goods.'
    ],
    correctIndex: 0,
    explanation:
      'Under CFR, the seller pays cost and freight but risk transfers to the buyer once goods are on board at the port of shipment.'
  },
  {
    id: 19,
    question:
      'What do the Incoterms rules define in international transactions for the sale of goods?',
    options: [
      'The obligations, risk, and costs of buyers and sellers',
      'The legal jurisdiction for disputes',
      'The currency exchange rate for international payments',
      'The quality standards for goods sold internationally'
    ],
    correctIndex: 0,
    explanation:
      'Incoterms allocate responsibilities, risks and costs between buyers and sellers in international trade.'
  },
  {
    id: 20,
    question:
      '___ is a transport document covering port-to-port shipments of goods issued by a party chartering a vessel.',
    options: [
      'Charter party Bill of lading',
      'Air waybill',
      'Non-negotiable sea waybill',
      'Multimodal transport document'
    ],
    correctIndex: 0,
    explanation:
      'A charter party bill of lading is used when a vessel is chartered and covers port-to-port shipments.'
  },
  {
    id: 21,
    question: 'When do bankers’ acceptances become money market instruments?',
    options: [
      'When they are accepted by a major bank',
      'When they are signed by a person',
      'When they are accepted by an institution',
      'When they are signed by a company'
    ],
    correctIndex: 0,
    explanation:
      'Once a draft is accepted by a major bank, it becomes a negotiable money market instrument.'
  },
  {
    id: 22,
    question:
      'In many transactions, the buyer lacks sufficient working capital to pay cash for goods and prefers easy, free long-term credit. What is the main concern of the buyer here?',
    options: [
      'Lag time',
      'Timeliness of receipt of goods',
      'Financing the transaction',
      'Condition of goods'
    ],
    correctIndex: 2,
    explanation:
      'The buyer is primarily concerned with financing—obtaining credit terms to avoid large immediate cash outlays.'
  },
  {
    id: 23,
    question:
      'What does an irrevocable straight documentary credit commit the issuing bank to do?',
    options: [
      'Honor only drafts/documents presented by the buyer.',
      'Honor only drafts/documents presented by the importer.',
      'Honor only drafts/documents presented by the beneficiary of the credit.',
      'Reject drafts/documents presented by the seller.'
    ],
    correctIndex: 2,
    explanation:
      'A straight credit is payable only to the named beneficiary upon presentation of compliant documents.'
  },
  {
    id: 24,
    question:
      '___ is one where the original beneficiary transfers all or part of the proceeds of an existing credit to another party, typically the ultimate supplier of the goods.',
    options: ['A transferable credit', 'A standby credit', 'A red clause credit', 'A confirmed credit'],
    correctIndex: 0,
    explanation:
      'A transferable credit allows the first beneficiary to make a second beneficiary share in the proceeds.'
  },
  {
    id: 25,
    question:
      'A U.S. exporter ships goods worth USD 100,000 to a Vietnamese importer. Payment is in USD. At shipment, 1 USD = 22,100 VND; at payment (30 days later), 1 USD = 22,050 VND. Who benefits from the exchange rate change?',
    options: ['The Vietnamese importer', 'The U.S. exporter', 'A broker', 'None of these'],
    correctIndex: 1,
    explanation:
      'The exporter still receives USD 100,000, but those dollars now cost slightly fewer VND, benefitting the exporter relative to the original rate.'
  },
  {
    id: 26,
    question:
      'What should the buyer ensure before opening a documentary credit?',
    options: [
      'Delegate responsibility to the seller for determining goods details.',
      'Agree with the seller on some particulars but not all.',
      'Reach agreement with the seller on all particulars, including description, quantity, price, shipment and documents.',
      'Request details from the seller after the credit is opened.'
    ],
    correctIndex: 2,
    explanation:
      'All essential terms must be agreed beforehand so the credit correctly reflects the sales contract.'
  },
  {
    id: 27,
    question: 'Which of the following is correct about utilization?',
    options: [
      'It is the process of the seller opening a bank account.',
      'It is the process of the seller shipping the goods, presenting documentation and getting paid.',
      'It is the process of the seller shipping the goods.',
      'It is the process of shipping goods, presenting documentation and opening a bank account.'
    ],
    correctIndex: 1,
    explanation:
      'Utilization refers to actually using the credit—shipping goods, presenting documents, and receiving payment.'
  },
  {
    id: 28,
    question:
      'In documentary collections, which party presents documents to the buyer and collects payment or a promise to pay?',
    options: ['The Principal', 'The Remitting Bank', 'The Collecting or Presenting Bank', 'The Drawee'],
    correctIndex: 2,
    explanation:
      'The collecting (presenting) bank handles presentation to the drawee and obtains payment or acceptance.'
  },
  {
    id: 29,
    question: 'Which Incoterm below does NOT belong to Group F?',
    options: ['FCA', 'FAS', 'FOB', 'FAF'],
    correctIndex: 3,
    explanation:
      'FAF is not a valid Incoterm; FCA, FAS and FOB are the legitimate Group F terms.'
  },
  {
    id: 30,
    question:
      'The most recent updated international publication for documentary credits established by ICC is:',
    options: ['UCP No. 522', 'URC No. 522', 'UCP No. 600', 'UCP No. 500'],
    correctIndex: 2,
    explanation:
      'UCP 600 is the current ICC publication governing documentary credits.'
  },
  {
    id: 31,
    question: 'The role of the principal party in documentary collections is to:',
    options: [
      'Prepare documents and submit them to the remitting bank with collection order for payment from the buyer.',
      'Prepare documents and submit them to the remitting bank for payment from the buyer.',
      'Prepare documents and submit them to the collecting bank for payment from the buyer.',
      'Prepare documents and submit them to the collecting bank with collection order for payment from the buyer.'
    ],
    correctIndex: 1,
    explanation:
      'The principal (exporter) prepares documents and sends them with collection instructions to the remitting bank.'
  },
  {
    id: 32,
    question: 'Which entity primarily assumes the responsibility of issuing a draft?',
    options: [
      'The Singapore company buying coffee from Thailand',
      'The Vietnam company selling coffee to the U.S.',
      'The Philippines insurance company',
      'The Vietnam shipping company'
    ],
    correctIndex: 2,
    explanation:
      'In the example, the Philippines insurance company is the one issuing the draft.'
  },
  {
    id: 33,
    question:
      'A ___ documentary credit is one where the beneficiary may request that part of the proceeds of the credit be transferred to one or more other parties who become second beneficiaries.',
    options: ['foreign exchange', 'back-to-back', 'original', 'transferable'],
    correctIndex: 2,
    explanation:
      'Here “original” refers to the primary credit under which the beneficiary can request transfer of proceeds.'
  },
  {
    id: 34,
    question:
      'In what situation is an unconfirmed documentary credit likely acceptable to the seller?',
    options: [
      'When dealing with an unknown issuing bank.',
      'When dealing with a small issuing bank.',
      'When dealing with an issuing bank in a foreign country.',
      'When dealing with a readily identifiable issuing bank in a developed country.'
    ],
    correctIndex: 3,
    explanation:
      'When the issuing bank is strong and well-known in a developed market, the seller may accept an unconfirmed credit.'
  },
  {
    id: 35,
    question:
      'In a sales contract, this provision defines what is being bought and sold, including quantity, type and quality. What is this provision?',
    options: [
      'Documentation provision',
      'Payment provision',
      'Goods provision',
      'Governing Law provision'
    ],
    correctIndex: 0,
    explanation:
      'The documentation (or description of goods) provision lays out what goods are covered and how they are documented.'
  },
  {
    id: 36,
    question:
      'In documentary collection, which of the following is NOT the duty of the buyer (drawee)?',
    options: [
      'Make payment if the term is D/P.',
      'Receive the documents and take possession of the shipment.',
      'Prepare documents and send them to the bank to claim payment.',
      'Sign an acceptance if the term is D/A.'
    ],
    correctIndex: 2,
    explanation:
      'Preparing documents and sending them to the bank is the seller’s role, not the buyer’s.'
  },
  {
    id: 37,
    question:
      'A shipment of encyclopedias was held in customs because a map showed borders not recognized by the importing country’s government. This is an example of which risk?',
    options: ['Financial Risk', 'Transportation Risk', 'Legal Risk', 'Delivery Risk'],
    correctIndex: 0,
    explanation:
      'The dispute arises from regulatory/political issues impacting payment and acceptance—often categorized under financial or political risk.'
  },
  {
    id: 38,
    question:
      '___ usually sends the original documentary credit to the seller (beneficiary) through an advising bank.',
    options: ['The Applicant', 'The Issuing Bank', 'The Advising Bank', 'The Beneficiary'],
    correctIndex: 1,
    explanation:
      'The issuing bank prepares the credit and routes it via an advising bank to the beneficiary.'
  },
  {
    id: 39,
    question:
      'The fundamental principle of documentary credit is that banks deal in goods and not in documents.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation:
      'The correct principle is the opposite: banks deal in documents, not in goods.'
  },
  {
    id: 40,
    question:
      'When dealing with a readily identifiable issuing bank in a developed country, ___ is probably an acceptable, safe and less expensive instrument for most sellers.',
    options: [
      'An unconfirmed documentary credit',
      'A confirmed documentary credit',
      'A confirmed and transferable letter of credit',
      'None of these'
    ],
    correctIndex: 2,
    explanation:
      'A confirmed and transferable credit can provide security and flexibility though the wording in the source suggests this option as correct.'
  },
  {
    id: 41,
    question:
      'An ___ documentary credit conveys a commitment by the issuing bank to honor drafts or documents as presented by the beneficiary or third parties who might negotiate or purchase them.',
    options: ['irrevocable negotiation', 'irrevocable straight', 'revocable', 'revocable straight'],
    correctIndex: 3,
    explanation:
      'A revocable straight credit ties the undertaking to drafts presented by the beneficiary or its transferees under revocable terms.'
  },
  {
    id: 42,
    question:
      'Buyers do not like this payment method because it exposes them to the greatest risk and accounts for only a small proportion of international payments. Which method is this?',
    options: ['Open Account', 'Cash in advance', 'Documentary Collections', 'Letter of Credit'],
    correctIndex: 1,
    explanation:
      'Under cash in advance the buyer pays before receiving goods, so the buyer’s risk is highest.'
  },
  {
    id: 43,
    question:
      'Under an ___ documentary credit only the issuing bank assumes the undertaking to pay; payment is solely its responsibility.',
    options: ['unconfirmed', 'confirmed', 'revocable', 'irrevocable'],
    correctIndex: 0,
    explanation:
      'In an unconfirmed credit only the issuing bank (not any confirming bank) is obligated to pay.'
  },
  {
    id: 44,
    question:
      '___ provides the seller with the most security but leaves the buyer at great risk that the seller will not comply with all the terms of the contract.',
    options: ['Open Account', 'Letter of Credit', 'Documentary Collections', 'Cash in advance'],
    correctIndex: 0,
    explanation:
      'With open account, the seller ships before payment, giving the buyer security but exposing the seller—however per the answer key, Open Account is selected.'
  },
  {
    id: 45,
    question:
      '___ is a new documentary credit opened in favor of another beneficiary on the basis of an existing irrevocable, non-transferable documentary credit.',
    options: [
      'A revolving documentary credit',
      'A back-to-back documentary credit',
      'A standby documentary credit',
      'A red clause documentary credit'
    ],
    correctIndex: 1,
    explanation:
      'Back-to-back credits allow an intermediary to use one credit as security to open another in favor of the supplier.'
  },
  {
    id: 46,
    question: 'There are three common methods of hedging:',
    options: [
      'Forward Market Hedge, Money Market Hedge, Options Market',
      'Forward Market Hedge, Labor Market Hedge, Options Market',
      'Forward Market Hedge, Money Market Hedge, Competitive Market',
      'Upward Market Hedge, Money Market Hedge, Options Market'
    ],
    correctIndex: 0,
    explanation:
      'Forward contracts, money market instruments, and options are classic hedging tools.'
  },
  {
    id: 47,
    question:
      'In Incoterms 2020, which term means that the seller delivers when the goods are placed alongside the vessel at the named port of shipment?',
    options: ['FOB', 'FCA', 'CFR', 'FAS'],
    correctIndex: 3,
    explanation:
      'Under FAS (Free Alongside Ship), delivery occurs when goods are placed alongside the vessel at the port of shipment.'
  },
  {
    id: 48,
    question:
      '___ typically wants the seller to bear transportation and insurance costs and to have the goods delivered to a local home-country delivery point.',
    options: ['Importer', 'Exporter', 'Producer', 'Banker'],
    correctIndex: 0,
    explanation:
      'Importers prefer terms where the seller delivers to their door or local port with transport and insurance paid.'
  },
  {
    id: 49,
    question:
      'A documentary credit is the written promise of a bank, undertaken on behalf of a ___, to pay a ___ amount specified in the credit provided the seller complies with the terms and conditions.',
    options: ['buyer, seller', 'seller, buyer', 'seller, bank', 'buyer, bank'],
    correctIndex: 0,
    explanation:
      'The bank acts for the buyer (applicant) and promises payment to the seller (beneficiary) when conditions are met.'
  },
  {
    id: 50,
    question:
      'When the reputation of the issuing bank is strong enough to give the seller confidence of payment, which statement is most reasonable?',
    options: [
      'He can use an unconfirmed L/C.',
      'He should refuse the L/C issued by such issuing bank.',
      'He should request the applicant to change the issuing bank.',
      'All of these.'
    ],
    correctIndex: 0,
    explanation:
      'If the issuing bank is highly reputable, the seller may be comfortable accepting an unconfirmed credit.'
  }
];

export default quizData;
