import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { apiRequest } from '../../services/api-client';
import { RootState } from '../../store';
import { QueryError } from '../../types/query.types';

export const useCourses = (options?: UseQueryOptions<any[], QueryError>) => {
  return useQuery({
    queryKey: ['courses'],
    queryFn: () =>
      apiRequest<any[]>({
        url: '/wp-json/learnpress/v1/courses',
        method: 'GET',
      }),
    ...options,
  });
};

export const useCourseDetails = (id: number | number, options?: UseQueryOptions<any, QueryError>) => {
  return useQuery({
    queryKey: ['course', id],
    queryFn: () =>
      apiRequest<any>({
        url: `/wp-json/learnpress/v1/courses/${id}`,
        method: 'GET',
      }),
    enabled: !!id,
    ...options,
  });
};

export const useMyCourses = (options?: UseQueryOptions<any[], QueryError>) => {
  const userId = useSelector((state: RootState) => state.authReducer.userDetails?.id);
  return useQuery({
    queryKey: ['my-courses', userId],
    queryFn: () =>
      apiRequest<any[]>({
        url: '/wp-json/learnpress/v1/courses?learned=true',
        method: 'GET',
      }),
    enabled: !!userId,
    ...options,
  });
};

export const useLessonDetails = (
  lessonId: number,
  optionsOrEnabled?: boolean | UseQueryOptions<any, QueryError>
) => {
  let enabled = !!lessonId;
  let restOptions: Partial<UseQueryOptions<any, QueryError>> = {};
  if (typeof optionsOrEnabled === 'boolean') {
    enabled = optionsOrEnabled;
  } else if (typeof optionsOrEnabled === 'object' && optionsOrEnabled !== null) {
    const { queryKey, queryFn, enabled: _enabled, ...rest } = optionsOrEnabled;
    restOptions = rest;
    if (typeof optionsOrEnabled.enabled === 'boolean') {
      enabled = optionsOrEnabled.enabled;
    }
  }
  return useQuery({
    queryKey: ['lesson', lessonId],
    queryFn: () =>
      apiRequest<any>({
        url: `/wp-json/learnpress/v1/lessons/${lessonId}`,
        method: 'GET',
      }),
    enabled,
    ...restOptions,
  });
};

export const useQuizDetails = (
  quizId: number,
  optionsOrEnabled?: boolean | UseQueryOptions<any, QueryError>
) => {
  let enabled = !!quizId;
  let restOptions: Partial<UseQueryOptions<any, QueryError>> = {};
  if (typeof optionsOrEnabled === 'boolean') {
    enabled = optionsOrEnabled;
  } else if (typeof optionsOrEnabled === 'object' && optionsOrEnabled !== null) {
    const { queryKey, queryFn, enabled: _enabled, ...rest } = optionsOrEnabled;
    restOptions = rest;
    if (typeof optionsOrEnabled.enabled === 'boolean') {
      enabled = optionsOrEnabled.enabled;
    }
  }
  return useQuery({
    queryKey: ['quiz', quizId],
    queryFn: () =>
      apiRequest<any>({
        url: `/wp-json/learnpress/v1/quiz/${quizId}`,
        method: 'GET',
      }),
    enabled,
    ...restOptions,
  });
};

export const useCourseBatches = (courseId: number, options?: UseQueryOptions<any, QueryError>) => {
  return useQuery({
    queryKey: ['course-batches', courseId],
    queryFn: () =>
      apiRequest<any>({
        url: `/wp-json/desun-lms/v1/course/${courseId}/batches`,
        method: 'GET',
      }),
    enabled: !!courseId,
    ...options,
  });
}; 