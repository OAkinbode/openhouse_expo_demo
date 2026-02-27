import supabase from "./superbase";

const TABLE_NAME = "visitors";

export async function getVisitors() {
  const { data, error } = await supabase.from(TABLE_NAME).select("*");

  if (error) {
    throw error;
  }
  return data;
}

export async function addVisitors(visitor: {
  visitor_name: string;
  interest: string;
}) {
  const { data, error } = await supabase.from(TABLE_NAME).insert([visitor]);

  if (error) {
    throw error;
  }

  console.log(data);
}

export async function updateVisitors(visitor: {
  visitor_name: string;
  interest: string;
}) {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update(visitor)
    .match({ visitor_name: visitor.visitor_name });

  console.log("results", error);
  if (error) {
    throw error;
  }
}

export async function updateVisitor2(
  visitor_id: number,
  new_visitor_data: {
    visitor_name: string;
    interest: string;
  }
) {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update(new_visitor_data)
    .match({ id: visitor_id });

  if (error) {
    throw error;
  }
}

export async function deleteVisitors(visitor_name: string) {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .delete()
    .match({ visitor_name });

  if (error) {
    throw error;
  }
}
