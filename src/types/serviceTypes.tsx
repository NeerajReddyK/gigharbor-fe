
export type serviceType = {
  id: string,
  freelancer_id: string,
  category: string,
  title: string,
  description: string,
  price: number,
  pricing_type: string,
  delivery_data: string,
  rating: string,
  total_reviews: string
}

export type ProjectType = {
  id: string,
  client_id: string,
  title: string,
  description: string,
  category: string,
  budget_min: string,
  budget_max: string,
  proposalCount: number,
  requiredSkills: string[],
  status: string,
  deadline: Date,
  created_at: Date
}

export type ProposalType = {
  id: string,
  freelancer_id: string,
  project_id: string,
  cover_letter: string,
  proposed_price: string,
  status: string,
  estimated_duration: string,
  submitted_at: Date
}