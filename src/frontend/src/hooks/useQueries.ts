import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { SurveyResponse } from "../backend.d";
import { useActor } from "./useActor";

export function useGetResponsesWithPassword(password: string) {
  const { actor, isFetching } = useActor();
  return useQuery<SurveyResponse[]>({
    queryKey: ["responses", password],
    queryFn: async () => {
      if (!actor || !password) return [];
      return (actor as any).getResponsesWithPassword(password);
    },
    enabled: !!actor && !isFetching && !!password,
  });
}

export function useResponseCount() {
  const { actor, isFetching } = useActor();
  return useQuery<number>({
    queryKey: ["responseCount"],
    queryFn: async () => {
      if (!actor) return 0;
      const count = await (actor as any).getResponseCount();
      return Number(count);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000,
  });
}

export function useSubmitResponse() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      email: string;
      isNeighborhoodClean: string;
      reasonForCleanliness: string;
      whoIsResponsible: string;
      isCivicSenseImportant: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitResponse(
        data.email,
        data.isNeighborhoodClean,
        data.reasonForCleanliness,
        data.whoIsResponsible,
        data.isCivicSenseImportant,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["responses"] });
      queryClient.invalidateQueries({ queryKey: ["responseCount"] });
    },
  });
}
