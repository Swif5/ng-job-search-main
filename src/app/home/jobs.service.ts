import { computed, Injectable, Signal, signal, WritableSignal } from "@angular/core";
import { ALL_JOBS, DETAILED } from "../../mocks";
import { JobValue } from "../model/job-value.interface";
import { JobListConstant } from "../model/job-list-constant.type";

type JobsDetailedConstants = { [key: number]: JobValue };

@Injectable({providedIn:'root'})
export class JobsService {

  private readonly STORAGE_KEY = 'favoriteJobIds';

  private _jobs: WritableSignal<JobListConstant[]> = signal(ALL_JOBS);
  private _detailedJobs: WritableSignal<JobsDetailedConstants> = signal(DETAILED);
  private _jobData: WritableSignal<JobValue | undefined> = signal(undefined);

  private _favoriteJobs: WritableSignal<JobListConstant[]> = signal([]);
  private _favoriteJobIds: WritableSignal<number[]> = signal(this.loadFavoritesIds());

  public readonly allJobsList: Signal<JobListConstant[]> = computed(() => this._jobs());
  public readonly jobData: Signal<JobValue | undefined> = computed(() => this._jobData());

  public readonly allFavoriteJobsList: Signal<JobListConstant[]> = computed(() => this._favoriteJobs());

  constructor() {
    this._favoriteJobs.set(this.loadFavoritesJobs());
  }

  private loadFavoritesIds(): number[] {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  private loadFavoritesJobs(): JobListConstant[] {
    return this.allJobsList().filter((job) => this._favoriteJobIds().includes(job.id)) ?? [];
  }

  private saveFavorites(ids: number[]): void {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(ids));
  }

  public isJobFavorite(jobId: number): boolean {
      return this._favoriteJobIds().includes(jobId);
  }

  public isFavoriteListEmpty(): boolean {
    return !this._favoriteJobs() || this._favoriteJobs().length === 0;
  }

  public addFavoriteJob(value: JobListConstant) {
    this._favoriteJobs.update((job) => [...job, value]);
    this._favoriteJobIds.update(ids => {
        const favoriteIdsList = [...ids, value.id];
        this.saveFavorites(favoriteIdsList);
        return favoriteIdsList;
    });
  }

  public removeFavoriteJob(value: JobListConstant) {
    const idToRemove = value.id;
    this._favoriteJobs.update((job) => job.filter((jobId) => jobId.id != idToRemove));
    this._favoriteJobIds.update(ids => {
        const favoriteIdsList = ids.filter((id) => id != idToRemove)
        this.saveFavorites(favoriteIdsList);
        return favoriteIdsList;
    });
  }

  public loadJobData(id: number){
    this._jobData.set(undefined);
    this._jobData.set(this._detailedJobs()[id]);
  }

}
